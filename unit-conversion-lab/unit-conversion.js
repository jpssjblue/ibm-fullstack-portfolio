function convertTmp() {
    var celsius = document.getElementById("celsius").value;
    var fahrenheit = document.getElementById("fahrenheit").value;
    if (celsius != "") {
        var retrievedF = (celsius * 9/5) + 32;
        document.getElementById("fahrenheit").value = +retrievedF.toFixed(4);
    }
    else if (fahrenheit != "") {
        var retrievedC = (fahrenheit - 32) * 5/9;
        document.getElementById("celsius").value = +retrievedC.toFixed(4);
    }
     else {
        alert("Please enter a value for Celsius or Fahrenheit.");
        document.getElementById("celsius").focus();
        return false;
    }
    
}
function convertWgt() {
    var kg = document.getElementById("kilograms").value;
    var lb = document.getElementById("pounds").value;
    if (kg != "") {
        var retrievedLb = kg * 2.205;
        document.getElementById("pounds").value = +retrievedLb.toFixed(4);
    }
    else if (lb != "") {
        var retrievedKg = lb / 2.205;
        document.getElementById("kilograms").value = +retrievedKg.toFixed(4);
    }
    else {
        alert("Please enter a value for Kilograms or Pounds.");
        document.getElementById("kilograms").focus();
        return false;
    }
}
function convertDist() {
    var km = document.getElementById("kilometers").value;
    var mi = document.getElementById("miles").value;
    if (km != "") {
        var retrievedMi = km * 0.62137;
        document.getElementById("miles").value = +retrievedMi.toFixed(4);
    }
    else if (mi != "") {
        var retrievedKm = mi / 0.62137;
        document.getElementById("kilometers").value = +retrievedKm.toFixed(4);
    }
    else {
        alert("Please enter a value for Kilometers or Miles.");
        document.getElementById("kilometers").focus();
        return false;
    }
}
