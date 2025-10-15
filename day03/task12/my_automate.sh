#!/bin/bash

tasks=$1
day=$2

total_tasks=$1
day_number=$2

day_dir=$(printf "day%02d" "$day_number")
mkdir -p "$day_dir"

for i in $(seq 1 "$total_tasks"); do
    task_dir=$(printf "task%02d" "$i")
    mkdir -p "$day_dir/$task_dir"
done