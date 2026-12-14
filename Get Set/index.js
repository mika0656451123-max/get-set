// class Cars {
//     constructor(marka, modele, age, color){
//         this.type = "Седан"
//         this.marka = newMarka
//         this.modele = newmodele
//         this.age = newage
//         this.color = newcolor
//         this.price = 100000

//     }
//     get markaInfo(){
//         return this.marka
// }
// set markaInfo(value){
//     this.marka = value
// }
// }

// let cars = new Cars("Bmw", "M5", "2000", "blue" )
// cars.markaInfo = "mersedes"
// console.log(cars.markaInfo);


class Student{
    constructor(name , lastName , group){
        this.name = name
        this.lastName = lastName
        this.group = group
    }

    set  (newName){
        if(newName. lengt < 4 ){
            alert("Слишком короткое имя")
        }
        this.name = newName

    }
}
let student = new Student("Maga", "Magaev", 25)
student.nameInfo = "чАН"
console.log(student);
