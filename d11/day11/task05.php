<?php

function form_is_submitted() {
    return isset($_POST['submit']);
}

function whoami() {
    $name = $_POST['name'] ?? null;
    $age = $_POST['age'] ?? null;
    $curriculum = $_POST['curriculum'] ?? null;

    $curriculum_labels = [
        'pge' => 'PGE (Programme Grande Ecole)',
        'msc' => 'MSc Pro',
        'coding' => 'Coding Academy',
        'wac' => 'Web@cademie'
    ];

    $curriculum = $curriculum_labels[$curriculum] ?? null;

    $valid_age = is_numeric($age) && $age >= 0;

    if ($name && $valid_age) {
        $output = "Hi, my name is $name and I'm $age years old.";
    } elseif (!$name && $valid_age) {
        $output = "Hi, I have no name and I'm $age years old.";
    } elseif ($name && !$valid_age) {
        $output = "Hi, my name is $name.";
    } else {
        $output = "Hi, I have no name.";
    }

    if (!empty($_POST['curriculum'])) {
        $output .= " I'm a student of $curriculum.";
    }

    echo $output;


}