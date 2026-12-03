// Seperate js file to keep the html and scripts seperate. Easier to read.
$(document).ready(function() {
    // Hide/Collapse anything that needs to not be visible at the start.
    $('#removalList').addClass('collapse', true);
    $('#listSavesOverlay').addClass('collapse', true);
    $('#itemNameError').hide();
    $('#itemCostError').hide();
    $('#itemWeightError').hide();

    // Toggle the visibility of the two lists when the button is clicked.
    $('.buttonSwitchLists').click(function() {
        $('#removalList').toggleClass('collapse');
        $('#primaryList').toggleClass('collapse');
    });

    // Toggle the visibility of the overlay when the button is clicked.
    $('.overlaySaveListToggle').click(function() {
        $('#listSavesOverlay').toggleClass('collapse');
        saveListCheck();
    });

    // Add item to the list when the button is clicked using the filled out form. (Assuming it's valid.)
    $('#buttonAddItem').click(function(event) {
        // Prevent default... To prevent auto reload.
        event.preventDefault();
        // Get the values from the input fields.
        var itemName = $('#itemNameInput').val();
        var itemCost = $('#itemCostInput').val();
        var itemWeight = $('#itemWeightInput').val();
        // Hide error messages.
        $('#itemNameError').text('');
        $('#itemNameError').hide();
        $('#itemCostError').text('');
        $('#itemCostError').hide();
        $('#itemWeightError').text('');
        $('#itemWeightError').hide();

        // I am not good at using JQuery.
        // Validate the inputs. Show a relevant error message if invalid.
        var validInput = true;
        if (itemName === '' || itemName === null) {
            validInput = false;
            $('#itemNameError').text('Please input a valid Name');
            $('#itemNameError').show();
        }; if (itemCost === '' || itemCost === null || isNaN(itemCost)) {
            validInput = false;
            $('#itemCostError').text('Please input a valid Cost');
            $('#itemCostError').show();
        } if (itemWeight === '' || itemWeight === null || isNaN(itemWeight)) {
            validInput = false;
            $('#itemWeightError').text('Please input a valid Weight');
            $('#itemWeightError').show();
        }if (validInput) {
            // Append the new item to the table if it's valid and then clear the input fields.
            $('#itemTableBody').append('<tr><td>' + itemName + '</td><td>' + itemCost + '</td><td>' + itemWeight + '</td><td><button class="buttonRemoveItem">Remove</button></td></tr>');
            $('#itemNameInput').val('');
            $('#itemCostInput').val('');
            $('#itemWeightInput').val('');
        };
        saveListAuto();
    });

    // Remove the item from the list when the remove button is clicked. Class version to prevent breaking. Thanks auto complete.
    $(document).on('click', '.buttonRemoveItem', function() {
        $(this).closest('tr').remove();
        saveListAuto();
    });

    // Whenver the budget value changes, we call a function.
    $(document).on('input', '#budgetInput', function() {
        calculateBudget();
    });

    // The calculation function. To calculate how much budget remains.
    function calculateBudget(){
        var totalCost = 0;
        // Check every item's cost value and add it to totalcost.
        $('#itemTableBody tr').each(function() {
            totalCost =+ parseFloat(($(this).find('td:eq(1)').text()));
        })
        // The calculate it based on budget. If 0 or NAN, then no budget and skip calculation.
        budget = parseFloat($('#budgetInput').val());
        if (!isNaN(budget) || budget == 0 ) {
            var remaining = budget - totalCost;
        } else {
            var remaining = 0;
        }

        // Display the values.
        $('#totalCostText').val(totalCost);
        $('#remainingBudgetText').val(remaining);
    };


    // Removal list functionality. Called whenever the page is switched to it.
    // Only shows the recomendations based on premade calculations.
    function removalListCalculate(){
        //Sad that I did not have enough time for this.
    };

    // Page's list saving and loading system.
    // Only the first slot is commented. The other two slots are identical and only differ in the storage name.
    // Saves the current list in LocalStorage when clicked in it's relevant slot.
    $('#buttonSaveList1').click(function() {
        // First we create an array and push items into it.
        var itemList = [];
        $('#itemTableBody tr').each(function() {
            var itemName = $(this).find('td:eq(0)').text();
            var itemCost = $(this).find('td:eq(1)').text();
            var itemWeight = $(this).find('td:eq(2)').text();
            itemList.push({ name: itemName, cost: itemCost, weight: itemWeight });
        });
        // Then we save the array in LocalStorage in JSON format.
        localStorage.setItem('saveList1', JSON.stringify(itemList));
        // We also save the budget value. Just in case.
        localStorage.setItem('saveList1Budget', parseFloat($('#budgetInput').val()));
        // Now we update the status to say "SAVED!"
        $('#saveList1Status').text('Save 1: SAVED!');
    });
    // Load the saved list from LocalStorage when clicked in it's relevant slot.
    $('#buttonLoadList1').click(function() {
        // First we confirm if there is a saved list in LocalStorage.
        if (localStorage.getItem('saveList1')) {
            // If there is, we parse it and create a variable to hold it.
            var itemList = JSON.parse(localStorage.getItem('saveList1'));
            // Then we clear the current table and append the items from the variable by creating new rows in a similar manner as when adding a new row.
            $('#itemTableBody').empty();
            $.each(itemList, function(index, item) {
                $('#itemTableBody').append('<tr><td>' + item.name + '</td><td>' + item.cost + '</td><td>' + item.weight + '</td><td><button class="buttonRemoveItem">Remove</button></td></tr>');
            });
            // Now we load the Budget.
            $('#budgetInput').val(localStorage.getItem('saveList1Budget'));
            // Now we update the status to say "LOADED!"
            $('#saveList1Status').text('Save 1: LOADED!');
            calculateBudget();
        }
    });

    // Now we can reuse the content from the first save/load buttons for the other two slots and only change the storage names.
    $('#buttonSaveList2').click(function() {
        var itemList = [];
        $('#itemTableBody tr').each(function() {
            var itemName = $(this).find('td:eq(0)').text();
            var itemCost = $(this).find('td:eq(1)').text();
            var itemWeight = $(this).find('td:eq(2)').text();
            itemList.push({ name: itemName, cost: itemCost, weight: itemWeight });
        });
        localStorage.setItem('saveList2', JSON.stringify(itemList));
        localStorage.setItem('saveList2Budget', parseFloat($('#budgetInput').val()));
        $('#saveList2Status').text('Save 2: SAVED!');
    });
    $('#buttonLoadList2').click(function() {
        if (localStorage.getItem('saveList2')) {
            var itemList = JSON.parse(localStorage.getItem('saveList2'));
            $('#itemTableBody').empty();
            $.each(itemList, function(index, item) {
                $('#itemTableBody').append('<tr><td>' + item.name + '</td><td>' + item.cost + '</td><td>' + item.weight + '</td><td><button class="buttonRemoveItem">Remove</button></td></tr>');
            });
            $('#budgetInput').val(localStorage.getItem('saveList2Budget'));
            $('#saveList2Status').text('Save 2: LOADED!');
            calculateBudget();
        }
    });
    $('#buttonSaveList3').click(function() {
        var itemList = [];
        $('#itemTableBody tr').each(function() {
            var itemName = $(this).find('td:eq(0)').text();
            var itemCost = $(this).find('td:eq(1)').text();
            var itemWeight = $(this).find('td:eq(2)').text();
            itemList.push({ name: itemName, cost: itemCost, weight: itemWeight });
        });
        localStorage.setItem('saveList3', JSON.stringify(itemList));
        localStorage.setItem('saveList3Budget', parseFloat($('#budgetInput').val()));
        $('#saveList3Status').text('Save 3: SAVED!');
    });
    $('#buttonLoadList3').click(function() {
        if (localStorage.getItem('saveList3')) {
            var itemList = JSON.parse(localStorage.getItem('saveList3'));
            $('#itemTableBody').empty();
            $.each(itemList, function(index, item) {
                $('#itemTableBody').append('<tr><td>' + item.name + '</td><td>' + item.cost + '</td><td>' + item.weight + '</td><td><button class="buttonRemoveItem">Remove</button></td></tr>');
            });
            $('#budgetInput').val(localStorage.getItem('saveList3Budget'));
            $('#saveList3Status').text('Save 3: LOADED!');
            calculateBudget();
        }
    });

    // Automatic list saving and loading system are just stripped versions of the buttons to allow it to be more automatic.
    // Automatic saving version. Called whenever a new item is added to the list or the list is deleted.
    function saveListAuto() {
        var itemList = [];
        $('#itemTableBody tr').each(function() {
            var itemName = $(this).find('td:eq(0)').text();
            var itemCost = $(this).find('td:eq(1)').text();
            var itemWeight = $(this).find('td:eq(2)').text();
            itemList.push({ name: itemName, cost: itemCost, weight: itemWeight });
        });
        localStorage.setItem('saveListAuto', JSON.stringify(itemList));
        localStorage.setItem('saveListAutoBudget', parseFloat($('#budgetInput').val()));
    };
    // Loads the automatically saved list when the page is loaded.
    if (localStorage.getItem('saveListAuto')) {
        var itemList = JSON.parse(localStorage.getItem('saveListAuto'));
        $('#itemTableBody').empty();
        $.each(itemList, function(index, item) {
            $('#itemTableBody').append('<tr><td>' + item.name + '</td><td>' + item.cost + '</td><td>' + item.weight + '</td><td><button class="buttonRemoveItem">Remove</button></td></tr>');
        });
        $('#budgetInput').val(localStorage.getItem('saveListAutoBudget'));
    };

    // Checks if the list saves contain anything. Updates the status text relevant to slot.
    // Made into an event to allow call every time the overlay is opened.
    function saveListCheck() {
        // Check if there is anything in the localStorage under that key.
        if (localStorage.getItem('saveList1')) {
            // If there is, change the status text to "Used"
            $('#saveList1Status').text('Save 1: Used');
        } else {
            // Otherwise change the status text to "Empty"
            $('#saveList1Status').text('Save 1: Empty');
        };

        if (localStorage.getItem('saveList2')) {
            $('#saveList2Status').text('Save 2: Used');
        } else {
            $('#saveList2Status').text('Save 2: Empty');
        };

        if (localStorage.getItem('saveList3')) {
            $('#saveList3Status').text('Save 3: Used');
        } else {
            $('#saveList3Status').text('Save 3: Empty');
        };
    };

    // Calculate. The. Budget.
    calculateBudget();
});