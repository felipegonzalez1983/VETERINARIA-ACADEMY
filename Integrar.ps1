$ErrorActionPreference = 'Stop'
$p = Join-Path $PWD 'src\App.jsx'
if (!(Test-Path $p)) { throw 'Ejecuta desde la raiz de VETERINARIA-ACADEMY.' }
$a = [IO.File]::ReadAllText($p)
if ($a -notmatch 'import Presentacion from') {
  if (!$a.Contains('const modulos = [') -or !$a.Contains('<div className="contenido">')) { throw 'La estructura de App.jsx cambio. No se modifico el archivo.' }
  $a = "import Presentacion from './Presentacion'`n" + $a
  if ($a -notmatch 'import LaboratorioCodigo from') { $a = "import LaboratorioCodigo from './LaboratorioCodigo'`n" + $a }
  $a = $a.Replace('const modulos = [', "const modulos = [`n  { id: 'presentacion', nombre: 'Modo exposicion', icono: BookOpen },")
  if ($a -notmatch "id:\s*'laboratorio'") { $a = $a.Replace('const modulos = [', "const modulos = [`n  { id: 'laboratorio', nombre: 'Codigo linea por linea', icono: Terminal },") }
  $a = $a.Replace('<div className="contenido">', "<div className=`"contenido`">`n          {pagina === 'presentacion' && <Presentacion />}")
  if ($a -notmatch "pagina\s*===\s*'laboratorio'") { $a = $a.Replace('<div className="contenido">', "<div className=`"contenido`">`n          {pagina === 'laboratorio' && <LaboratorioCodigo />}") }
  [IO.File]::WriteAllText($p, $a, [Text.UTF8Encoding]::new($false))
  Write-Host 'Integracion completada. Revisa git diff y ejecuta npm run dev.'
} else { Write-Host 'Presentacion ya integrada.' }
