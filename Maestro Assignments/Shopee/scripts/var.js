output.SEARCH_QUERY = "Oversized Heavy T-Shirt for Men"
output.COPIED_ITEM_TEXT = "";

if(typeof maestro.copiedText !== "undefined"){
    // theres a '0' in the first character, so I disregard it
    text = maestro.copiedText.slice(1); 
    // splitting the text by white spaces into an array of words
    // getting the first three words, joining them back into a single string separated by whitespaces
    firstThreeWords = text.split(/\s+/).slice(0, 3).join(' ');
    output.COPIED_ITEM_TEXT = firstThreeWords
    
    console.log(output.COPIED_ITEM_TEXT)
}
