<?php

function sequence(int $n): void {
    if ($n < 0) {
        return;
    }

    $current = "1";

    for ($i = 0; $i <= $n; $i++) {
        echo $current . PHP_EOL;

        $next = "";
        $count = 1;

        for ($j = 0; $j < strlen($current); $j++) {
            if (isset($current[$j + 1]) && $current[$j] === $current[$j + 1]) {
                $count++;
            } else {
                $next .= $count . $current[$j];
                $count = 1;
            }
        }
        $current = $next;
    }   
}

?>