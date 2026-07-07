import {student} from './studentData.js'
student.forEach((data, index) => {
  document.body.innerHTML +=`
  <div class="list-containor">
      <img src="${data.image}">
      <p>ID: ${data.id}</p>
    <p>Name: ${data.fname + ' ' + data.lname.flname + ' ' + data.lname.llname}</p>
  </div>
  `;
});