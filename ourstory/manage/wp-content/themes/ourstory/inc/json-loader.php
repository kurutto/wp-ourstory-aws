<?php
function load_json_list($path, $key) {
  if (!file_exists($path)) {
    return NULL;
  }

  $json = file_get_contents($path);
  $data = json_decode($json, true);

  if (json_last_error() !== JSON_ERROR_NONE) {
    return NULL;
  }

  return $data[$key] ?? [];
}
