<?php 
    $pesan = $_POST['pesan'];

    file_put_contents('chat.txt', "$pesan\n", FILE_APPEND);
?>