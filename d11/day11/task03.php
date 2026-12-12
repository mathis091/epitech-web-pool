<?php

function dynamic_body() {
    if (isset($_GET['page'])) {
        $page = $_GET['page'];

        if (in_array($page, ['home', 'php', 'sql'])) {
            return file_get_contents($page . '.html');
        } else {
            return '<p>Unknown page</p>';
        }
    } else {
        return '<p>Unknown page</p>';
    }
}

?>