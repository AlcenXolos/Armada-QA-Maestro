if (TO_CHECK == "time") { // not used
    output.time = maestro.copiedText;
    output.converted_milliseconds = 0;

    function timeToMilliseconds(timeString) {
        // Split the time string by ":" into minutes and seconds
        const [minutes, seconds] = timeString.split(":").map(Number);

        // Convert minutes to seconds and then to milliseconds
        const totalSeconds = (minutes * 60) + seconds;

        // Convert seconds to milliseconds
        return totalSeconds * 1000;
    }

    const milliseconds = timeToMilliseconds(output.time);
    output.converted_milliseconds = milliseconds;

    console.log(output.converted_milliseconds);

}

else if (TO_CHECK == "song title") {
    output.current_song_title = maestro.copiedText;
}