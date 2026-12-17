// დავალება, რესტორნის ანგარიშის განაწილება
const SALARY = 100;
const billText  = "82";
const friends = 4;

const bill = Number(billText);
const howMuchRest = bill % friends;
console.log("ნაშთი არის: ", howMuchRest);

const leftover = bill % friends;
console.log("დარჩა გადასახდელი: ", leftover);

const isMembersOddOrEven = friends % 2 === 0;
console.log("is members odd or even: ", isMembersOddOrEven?"Even":"Add");

if(SALARY>bill && SALARY > 0){
    console.log("შენს ბალანსზე საკმარისი თანხაა")
}else{
    console.log("შენს ბალანსზე არაა საკმარისი თანხა!!")
}

// print number "ten"
console.log("Print number ten: ", Number("Ten"));