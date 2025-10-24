<?php

function calc_average(array $numbers) {
    $sum = array_sum($numbers);
    $count = count($numbers);

    $average = $sum / $count;
    return round($average, 1);
}

?>