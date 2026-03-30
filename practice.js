// for (let i = 0; i < 3; i++) {
//   setTimeout(() => console.log(i), 100);
// }


const obj = {
  name: "JS",
  getName: function() {
    return () => this.name;
  }
}
console.log(obj.getName()());