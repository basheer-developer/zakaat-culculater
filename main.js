var goldGram = +prompt("Gold kitne gram hai?");
var goldPrice = +prompt("1 gram Gold ki price (PKR)?");

var silverGram = +prompt("Silver kitne gram hai?");
var silverPrice = +prompt("1 gram Silver ki price (PKR)?");

var cash = +prompt("Cash / Bank balance (PKR)?");
var business = +prompt("Business goods ki value (PKR)?");

var totalGold = goldGram * goldPrice;
var totalSilver = silverGram * silverPrice;

var totalWealth = totalGold + totalSilver + cash + business;

var nisab = 612.36 * silverPrice;

if (totalWealth >= nisab) {

    var zakat = totalWealth * 2.5 / 100;

    alert(
        "Total Wealth: " + totalWealth + " PKR\n" +
        "Nisab: " + nisab + " PKR\n" +
        "Zakat Farz Hai\n" +
        "Zakat (2.5%): " + zakat + " PKR"
    );

} else {

    alert(
        "Total Wealth: " + totalWealth + " PKR\n" +
        "Nisab: " + nisab + " PKR\n" +
        "Aap par Zakat farz nahi hai"
    );

}

