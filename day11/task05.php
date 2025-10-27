<?php

function form_is_submitted() {

}

function whoami() {
    $name = $_POST['name'] ?? null;
    $age = $_POST['age'] ?? null;

    $valid_age = is_numeric($age) && $age >= 0;

    if ($name && $valid_age) {
        echo "Hi, my name is $name and I'm $age years old.";
    } elseif (!$name && $valid_age) {
        echo "Hi, I have no name and I'm $age years old.";
    } elseif ($name && !$valid_age) {
        echo "Hi, my name is $name.";
    } else {
        echo "Hi, I have no name.";
    }
}