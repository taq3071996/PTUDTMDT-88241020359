$(function() {
$("#consume").click(function() {
var url =
"http://www.randyconnolly.com/funwebdev/services/travel/cities.php";
$.get(url, function (data, status) {
    if (status == "success") {
var list = "";

if (status == "success") {

// loop through JSON data and add each city to list
for (var i=0; i < data.length; i++) {
list += data[i].name + "<br>";
}
$("#results").html(list);
}
}
});
});
});