
// Get HTML Elements
const nameInput = document.getElementById("userName");
const themeSelect = document.getElementById("theme");

const saveBtn = document.getElementById("saveBtn");
const clearBtn = document.getElementById("clearBtn");

const displayName = document.getElementById("displayName");
const displayTheme = document.getElementById("displayTheme");
const status = document.getElementById("status");


// Apply Selected Theme
function applyTheme(theme)
{
    document.body.classList.toggle("dark", theme === "dark");

}
 

function applyTheme(theme)
{
    document.body.classList.toggle("light", theme === "light");
}


// Display Saved Data
function displayData(name, theme)
{
    displayName.textContent = "Name: " + name;

    displayTheme.textContent = "Theme: " + theme;

    status.textContent = "Preferences loaded successfully.";
}


// Save User Data
saveBtn.addEventListener("click", function()
{
    const name = nameInput.value.trim();
    const theme = themeSelect.value;

    if (name === "")
    {
        status.textContent = "Please enter your name.";
        nameInput.focus();
        return;
    }

    // Store Data in LocalStorage
    localStorage.setItem("userName", name);

    localStorage.setItem("userTheme", theme);

    // Apply and Display Preferences
    applyTheme(theme);

    displayData(name, theme);
});


// Retrieve Data from LocalStorage
window.addEventListener("load", function()
{
    const savedName = localStorage.getItem("userName");

    const savedTheme = localStorage.getItem("userTheme");

    if (savedName && savedTheme)
    {
        nameInput.value = savedName;

        themeSelect.value = savedTheme;

        applyTheme(savedTheme);

        displayData(savedName, savedTheme);
    }
});


// Clear Saved Data
clearBtn.addEventListener("click", function()
{
    localStorage.removeItem("userName");

    localStorage.removeItem("userTheme");

    nameInput.value = "";

    themeSelect.value = "light";

    applyTheme("light");

    displayName.textContent = "Name: Not saved";

    displayTheme.textContent = "Theme: Not saved";

    status.textContent = "Saved information has been cleared.";
});
