<?php

function get_shortest(array $arr) {
    $shortest = null;

    foreach ($arr as $str) {
        if ($shortest === null || strlen($str) < strlen($shortest)) {
            $shortest = $str;
        }
    }
    return $shortest;
}

?>