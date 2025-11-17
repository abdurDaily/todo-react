import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";
import Swal from "sweetalert2";

PassProtect

function App() {
  let [title, setTitle] = useState("");

  let [notes, setNotes] = useState([
    { id: 1, title: "task 01" },
    { id: 2, title: "task 02" },
  ]);

  let inputHandler = (e) => {  
    setTitle(e.target.value);
  };

  let formSubmitHandler = (e) => {
    e.preventDefault();

    if(title.trim() == ''){
      return alert('insert something...');
    }

    let newObj = {id: notes.length + 1,title: title,};

    setNotes([newObj, ...notes]);
    setTitle("");
  };

  let removeHandler = (rmvId) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success",
        });
        setNotes(notes.filter((el) => el.id != rmvId));
      }
    });
    
  };

  return (
    <>
      <div className="container card p-3 shadow mt-3">
        <div className="row">
          <div className="col-4">
            <form action="" className="d-flex" onSubmit={formSubmitHandler}>
              <input
                value={title}
                onChange={inputHandler}
                className="form-control p-2"
                placeholder="title"
                type="text"
              />
              <button className="btn btn-primary">submit</button>
            </form>
          </div>
          <div className="col-8">
            <table className="table table-bordered">
              <tr>
                <th>#</th>
                <th>Title</th>
                <th>Action</th>
              </tr>
              {notes.map((item, index) => {
                return (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{item.title}</td>
                    <td>
                      <button type="button" className="btn btn-primary btn-sm">
                        Edit
                      </button>
                      <button
                        onClick={() => {
                          removeHandler(item.id);
                        }}
                        type="button"
                        className="btn btn-danger btn-sm"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
