(function() {
    // Get the current URL's query parameters
    var queryParams = window.location.search;

    if (queryParams) {
        // Get all <a> tags on the page
        var links = document.querySelectorAll('a');

        // Loop through each link
        links.forEach(function(link) {
            // Get the current href of the link
            var href = link.getAttribute('href');

            if (href) {
                // Check if the link already has query parameters
                if (href.indexOf('?') > -1) {
                    // If it does, append the current page's query params to the existing ones
                    href += '&' + queryParams.substring(1);
                } else {
                    // If it doesn't, add the current page's query params
                    href += queryParams;
                }

                // Set the updated href back to the link
                link.setAttribute('href', href);
            }
        });
    }
})();
