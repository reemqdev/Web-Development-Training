
/* =========================================
   1. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", function () {

        navigation.classList.toggle("active");

        const isOpen = navigation.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.innerHTML = isOpen
            ? '<i class="fas fa-xmark"></i>'
            : '<i class="fas fa-bars"></i>';

    });

}


/* =========================================
   2. DROPDOWN MENU
========================================= */

const dropdownToggle = document.getElementById("dropdownToggle");
const servicesDropdown = document.getElementById("servicesDropdown");

if (dropdownToggle && servicesDropdown) {

    dropdownToggle.addEventListener("click", function (event) {

        event.preventDefault();

        servicesDropdown.classList.toggle("open");

        const isOpen = servicesDropdown.classList.contains("open");

        dropdownToggle.setAttribute("aria-expanded", isOpen);

    });

}


/* =========================================
   3. CLOSE MOBILE MENU AFTER CLICK
========================================= */

const navigationLinks = document.querySelectorAll(
    ".navigation a:not(.dropdown-toggle)"
);

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (navigation) {
            navigation.classList.remove("active");
        }

        if (menuToggle) {
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }

        if (servicesDropdown) {
            servicesDropdown.classList.remove("open");
        }

    });

});


/* Close dropdown when clicking outside */

document.addEventListener("click", function (event) {

    if (
        servicesDropdown &&
        !servicesDropdown.contains(event.target)
    ) {
        servicesDropdown.classList.remove("open");

        if (dropdownToggle) {
            dropdownToggle.setAttribute("aria-expanded", "false");
        }
    }

});


/* =========================================
   4. BACK TO TOP
========================================= */

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 350) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }

    });

    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

}


/* =========================================
   5. GRID AND LIST VIEW
========================================= */

const productsContainer = document.getElementById("productsContainer");
const gridViewBtn = document.getElementById("gridViewBtn");
const listViewBtn = document.getElementById("listViewBtn");

if (productsContainer && gridViewBtn && listViewBtn) {

    gridViewBtn.addEventListener("click", function () {

        productsContainer.classList.remove("list-view");

        gridViewBtn.classList.add("active");
        listViewBtn.classList.remove("active");

    });


    listViewBtn.addEventListener("click", function () {

        productsContainer.classList.add("list-view");

        listViewBtn.classList.add("active");
        gridViewBtn.classList.remove("active");

    });

}


/* =========================================
   6. PRODUCT FAVORITE BUTTONS
========================================= */

const favoriteButtons = document.querySelectorAll(".product-favorite");

favoriteButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        button.classList.toggle("is-favorite");

        const icon = button.querySelector("i");

        if (icon) {
            icon.classList.toggle("far");
            icon.classList.toggle("fas");
        }

    });

});


/* =========================================
   7. ADD TO CART DEMO
========================================= */

const cartButtons = document.querySelectorAll(
    ".add-cart-btn, .featured-cart-btn"
);

cartButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const originalText = button.innerHTML;

        button.innerHTML = '<i class="fas fa-check"></i> Added';
        button.classList.add("cart-added");

        button.disabled = true;

        setTimeout(function () {

            button.innerHTML = originalText;
            button.classList.remove("cart-added");
            button.disabled = false;

        }, 1500);

    });

});


/* =========================================
   8. SOCIAL MEDIA SHARE BUTTON
========================================= */

const shareMainBtn = document.getElementById("shareMainBtn");
const shareWidget = document.getElementById("shareWidget");

if (shareMainBtn && shareWidget) {

    shareMainBtn.addEventListener("click", function () {

        shareWidget.classList.toggle("share-open");

        const isOpen = shareWidget.classList.contains("share-open");

        shareMainBtn.setAttribute("aria-expanded", isOpen);

    });

}


/* Social sharing links */

const shareOptions = document.querySelectorAll(".share-option");

shareOptions.forEach(function (link) {

    link.addEventListener("click", function (event) {

        event.preventDefault();

        const pageURL = window.location.href;
        const pageTitle = document.title;

        const encodedURL = encodeURIComponent(pageURL);
        const encodedTitle = encodeURIComponent(pageTitle);

        const platform = link.dataset.share;

        let shareURL = "";

        if (platform === "facebook") {

            shareURL =
                "https://www.facebook.com/sharer/sharer.php?u=" +
                encodedURL;

        } else if (platform === "twitter") {

            shareURL =
                "https://twitter.com/intent/tweet?url=" +
                encodedURL +
                "&text=" +
                encodedTitle;

        } else if (platform === "reddit") {

            shareURL =
                "https://www.reddit.com/submit?url=" +
                encodedURL +
                "&title=" +
                encodedTitle;

        } else if (platform === "instagram") {

            if (navigator.clipboard && window.isSecureContext) {

                navigator.clipboard.writeText(pageURL)
                    .then(function () {
                        alert("Website link copied! You can now share it on Instagram.");
                    })
                    .catch(function () {
                        alert("Please copy the website link from your browser.");
                    });

            } else {
                alert("Please copy the website link from your browser.");
            }

            return;

        }

        if (shareURL) {

            window.open(
                shareURL,
                "_blank",
                "width=650,height=500"
            );

        }

    });

});


/* =========================================
   9. TO-DO LIST
========================================= */

const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");

const todoCount = document.getElementById("todoCount");
const todoEmpty = document.getElementById("todoEmpty");

const clearCompletedBtn = document.getElementById("clearCompletedBtn");

const todoProgressBar = document.getElementById("todoProgressBar");
const todoProgressPercent = document.getElementById("todoProgressPercent");


function updateTodoStatus() {

    if (!todoList) return;

    const tasks = todoList.querySelectorAll(".todo-item");

    const completedTasks = todoList.querySelectorAll(
        ".todo-item.completed"
    );

    const remainingTasks = tasks.length - completedTasks.length;

    const totalTasks = tasks.length;

    if (todoCount) {

        todoCount.textContent =
            remainingTasks +
            (remainingTasks === 1 ? " task remaining" : " tasks remaining");

    }

    if (todoEmpty) {
        todoEmpty.style.display = totalTasks === 0 ? "flex" : "none";
    }

    let progress = 0;

    if (totalTasks > 0) {
        progress = Math.round(
            (completedTasks.length / totalTasks) * 100
        );
    }

    if (todoProgressBar) {
        todoProgressBar.style.width = progress + "%";
    }

    if (todoProgressPercent) {
        todoProgressPercent.textContent = progress + "%";
    }

}


function createTodoTask(taskText) {

    const listItem = document.createElement("li");
    listItem.className = "todo-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "todo-check";

    const taskSpan = document.createElement("span");
    taskSpan.className = "todo-task-text";

    // textContent prevents entered text from being interpreted as HTML
    taskSpan.textContent = taskText;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "todo-delete";
    deleteButton.setAttribute("aria-label", "Delete task");

    const deleteIcon = document.createElement("i");
    deleteIcon.className = "fas fa-trash";

    deleteButton.appendChild(deleteIcon);

    listItem.appendChild(checkbox);
    listItem.appendChild(taskSpan);
    listItem.appendChild(deleteButton);

    todoList.appendChild(listItem);


    // Mark task as completed

    checkbox.addEventListener("change", function () {

        listItem.classList.toggle(
            "completed",
            checkbox.checked
        );

        updateTodoStatus();

    });


    // Delete task

    deleteButton.addEventListener("click", function () {

        listItem.remove();

        updateTodoStatus();

    });


    updateTodoStatus();

}


if (todoForm && todoInput && todoList) {

    todoForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const taskText = todoInput.value.trim();

        if (taskText === "") {
            return;
        }

        createTodoTask(taskText);

        todoInput.value = "";

        todoInput.focus();

    });

}


/* Clear completed tasks */

if (clearCompletedBtn && todoList) {

    clearCompletedBtn.addEventListener("click", function () {

        const completedTasks = todoList.querySelectorAll(
            ".todo-item.completed"
        );

        completedTasks.forEach(function (task) {
            task.remove();
        });

        updateTodoStatus();

    });

}


updateTodoStatus();


/* =========================================
   10. CONTACT FORM DEMO
========================================= */

const contactForm = document.getElementById("contactForm");
const contactFeedback = document.getElementById("contactFeedback");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        if (contactFeedback) {
            contactFeedback.textContent =
                "Thank you! Your message form has been completed successfully.";
        }

        contactForm.reset();

    });

}


