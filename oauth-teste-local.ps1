# Digi.Urb - teste local OAuth com PKCE; nenhum segredo é salvo.
# Execute no PowerShell do seu computador, não em uma página pública.
$ErrorActionPreference = 'Stop'
$clientId = '7329713523937848'
$redirect = 'https://antoniobernardes.github.io/digiurb/'
function New-RandomBase64Url([int]$size) {
    $bytes = New-Object byte[] $size
    $rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
    try { $rng.GetBytes($bytes) } finally { $rng.Dispose() }
    return [Convert]::ToBase64String($bytes).TrimEnd('=').Replace('+','-').Replace('/','_')
}
function Read-PrivateText([string]$label) {
    $secure = Read-Host $label -AsSecureString
    $ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
    try { return [Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr) }
    finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr); $secure.Dispose() }
}
function Escape([string]$s) { return [Uri]::EscapeDataString($s) }
function Read-Query([Uri]$u) {
    $result = @{}
    foreach ($part in $u.Query.TrimStart('?').Split('&')) {
        if (-not $part) { continue }
        $pair = $part.Split('=',2)
        $key = [Uri]::UnescapeDataString($pair[0].Replace('+',' '))
        if ($result.ContainsKey($key)) { throw 'Retorno OAuth com parâmetros duplicados.' }
        $result[$key] = if ($pair.Length -eq 2) { [Uri]::UnescapeDataString($pair[1].Replace('+',' ')) } else { '' }
    }
    return $result
}
function Error-Status($failure) {
    if ($null -ne $failure.Exception.Response -and $null -ne $failure.Exception.Response.StatusCode) {
        return [int]$failure.Exception.Response.StatusCode
    }
    return 'indisponível'
}
$verifier = New-RandomBase64Url 48
$state = New-RandomBase64Url 32
$sha = [Security.Cryptography.SHA256]::Create()
try { $challenge = [Convert]::ToBase64String($sha.ComputeHash([Text.Encoding]::ASCII.GetBytes($verifier))).TrimEnd('=').Replace('+','-').Replace('/','_') }
finally { $sha.Dispose() }
$authorize = 'https://auth.mercadolivre.com.br/authorization?response_type=code&client_id=' + $clientId + '&redirect_uri=' + (Escape $redirect) + '&state=' + (Escape $state) + '&code_challenge=' + (Escape $challenge) + '&code_challenge_method=S256'
try {
    Write-Host 'Abra a página de autorização e confira a aplicação Digi.Urb UFSCar.'
    Start-Process $authorize
    $returned = Read-PrivateText 'No retorno GitHub, clique em Copiar retorno e cole aqui (entrada oculta)'
    $u = [Uri]$returned
    if (-not $u.IsAbsoluteUri -or $u.Scheme -ne 'https' -or $u.Host -ne 'antoniobernardes.github.io' -or $u.AbsolutePath -cne '/digiurb/' -or -not $u.IsDefaultPort -or $u.UserInfo) { throw 'URI de retorno inesperada.' }
    $q = Read-Query $u
    if ($q.error) { throw 'A autorização não foi concedida.' }
    if (-not $q.code -or -not $q.state -or $q.state -cne $state) { throw 'Código ou estado inválido. Reinicie a autorização.' }
    try { Set-Clipboard -Value '' } catch {}
    $clientSecret = Read-PrivateText 'Informe a chave secreta da aplicação, obtida diretamente no DevCenter'
    if (-not $clientSecret) { throw 'Chave não informada.' }
    $body = @{grant_type='authorization_code';client_id=$clientId;client_secret=$clientSecret;code=$q.code;redirect_uri=$redirect;code_verifier=$verifier}
    try {
        $token = Invoke-RestMethod -Method Post -Uri 'https://api.mercadolibre.com/oauth/token' -ContentType 'application/x-www-form-urlencoded' -Body $body
    } catch { Write-Host ('Troca OAuth não concluída. HTTP: ' + (Error-Status $_)); return }
    if (-not $token.access_token) { throw 'A resposta não contém um token de acesso.' }
    Write-Host 'OAuth concluído. Token mantido somente na memória deste processo.'
    $headers = @{Authorization=('Bearer ' + $token.access_token)}
    $item = Read-Host 'ID de item MLB autorizado para teste (Enter para pular)'
    if (-not $item) { return }
    if ($item -notmatch '^MLB[0-9]+$') { throw 'ID do item inválido.' }
    $cep = Read-Host 'CEP de destino de teste, 8 dígitos'
    if ($cep -notmatch '^[0-9]{8}$') { throw 'CEP inválido.' }
    try {
        $shipping = Invoke-RestMethod -Method Get -Uri ('https://api.mercadolibre.com/items/' + $item + '/shipping_options?zip_code=' + $cep) -Headers $headers
        Write-Host 'Consulta concluída. Apenas os dados de envio necessários serão exibidos:'
        $shipping.options | ForEach-Object {
            [PSCustomObject]@{ Modalidade=$_.name; Frete=$_.cost; Moeda=$_.currency_id; EntregaEstimada=$_.estimated_delivery_time.date }
        } | Format-Table -AutoSize
    } catch { Write-Host ('Consulta de frete não concluída. HTTP: ' + (Error-Status $_)) }
} catch {
    Write-Host 'Teste interrompido. Confira a autorização, o estado, o formato do retorno ou os parâmetros informados.'
} finally {
    Remove-Variable clientSecret,body,token,headers,returned,u,q,verifier,state,authorize,challenge,shipping -ErrorAction SilentlyContinue
}
