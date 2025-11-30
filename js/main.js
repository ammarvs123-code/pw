function res(per) {
  var w = true;
  if (per.mail.value.trim() == "") {
    alert("The mail is required!");
    w = false;
  }
  if (per.name.value.trim() == "") {
    alert("The name is required!");
    w = false;
  }
  if (per.lname.value.trim() == "") {
    alert("The last name is required!");
    w = false;
  }
  var s = 0;
  var p = 0;
  if (per.food.value == "2") s += 2;
  if (per.check[0].checked == true) {
    s++;
    p++;
  }
  if (per.check[1].checked == false) {
    s++;
    p++;
  }
  if (per.check[2].checked == true) {
    s++;
    p++;
  }
  if (per.check[3].checked == true) {
    s++;
    p++;
  }
  if (per.check[4].checked == false) {
    s++;
    p++;
  }
  if (p == 5) s++;
  if (per.palace.value == "2") s += 2;
  if (w) alert("Your result: " + s + "/10");
  if (w && per.sub.checked) alert("Thn for the sub <3");
}
