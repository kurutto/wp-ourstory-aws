<?php
// セキュリティヘッダー
header('Content-Type: text/plain; charset=UTF-8');
header('X-Content-Type-Options: nosniff');

$postcode = isset($_GET['postcode']) ? $_GET['postcode'] : '';

$csvPath = __DIR__ . '/KEN_ALL.CSV';
if (!file_exists($csvPath)) {
    error_log('KEN_ALL.CSV not found');
    echo '';
    exit;
}

$fp = fopen($csvPath, 'r');
if ($fp === false) {
    error_log('Failed to open KEN_ALL.CSV');
    echo '';
    exit;
}
$arrRtn = '';
while($arrData = fgetcsv($fp)){
  if(isset($arrData[2]) && $arrData[2] === $postcode){
    $arrRtn = mb_convert_encoding($arrData[6] . $arrData[7] . $arrData[8], 'UTF-8', 'SJIS-win');
		break;
  }
}
fclose($fp);
print($arrRtn);
?>