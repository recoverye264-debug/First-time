export const student = [{
  image: 'image/5.jpg',
  id: 'WOUR/1244/17',
  fname: 'Endris',
  lname:{
    flname: 'Ali',
    llname: 'Mohammed'
  }
},
{
  image: 'image/7.jpg',
  id: 'WOUR/1255/17',
  fname: 'Seid',
  lname: {
    flname: 'Ali',
    llname: 'Mohammed'
  }
}];

console.log(JSON.stringify(student))
//console.log(localStorage.setItem('studentData',  JSON.stringify(student)));