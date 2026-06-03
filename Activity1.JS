var choice = prompt("welcome to area calculator. \nplease choose your choice \n1.area of rectangle \n2.area of triangle  \n3.area of circle  \n4.area of parallelogram");
if (choice == 1) {
    var l = prompt("enter the length");
    var b = prompt("enter the breadth");
    var result = Number(l) * Number(b);
    alert("the area of rectangle is " + result);
}
if (choice == 2) {
    var b = prompt("enter the base");
    var h = prompt("enter the height");var result = Number(h) * Number(b) / 2;
    alert("the area of triangle is " + result);
}
if (choice == 3) {
    var r = prompt("enter the radius");
    var result = 3.14 * Number(r) * Number(r);
    alert("the area of circle is " + result);
}
if (choice == 4) {
    var h = prompt("enter the height");
    var cb = prompt("enter the corresponding base");
    var result = Number(h) * Number(cb);
    alert("the area of parallelogram is " + result);
}