
function nextPage(pageNumber) {

    // Get all invitation pages
    const pages = document.querySelectorAll(".page");

    // Hide all pages
    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    // Display selected page
    const selectedPage = document.getElementById("page" + pageNumber);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    // Update page number
    document.getElementById("pageNumber").innerText =
        "Page " + pageNumber + " of 3";

}
