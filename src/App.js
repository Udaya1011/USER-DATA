import { isEditable } from "@testing-library/user-event/dist/utils";
import React,{useState,useEffect} from "react";
import  {Form,Button,FloatingLabel,Table}  from "react-bootstrap";
import "./App.css";


function App(){

    const [users, setUsers] = useState(() => {
      const savedUsers = localStorage.getItem("users");
      return savedUsers ? JSON.parse(savedUsers) : [];
    });
     useEffect(() => {
       localStorage.setItem("users", JSON.stringify(users));
     }, [users]);
    const [showform,setShowForm]=useState(false);
    const[edit,setEdit]=useState(false);
    const[search,setSearch]=useState("");
    const [formdata,setFormData]=useState({id:null,name:"",email:"",aadhaar:"",phno:"",address:"",pan:""})
    const usersPage=5;
    const[page,setPage]=useState(1);
    const handleChange=(e) => {
        setFormData({...formdata,[e.target.name]:e.target.value});
    }
    const handleSave=()=>{
        if(!formdata.name || !formdata.phno){
            alert("NAME AND PHONE NUMBER ARE REQUIRED")
            return;
        }
        if(edit){
            setUsers(users.map((u)=>(u.id === formdata.id ? formdata : u )))
        }
        else{
            setUsers([...users,{...formdata,id:Date.now()}])
        }

        setFormData({
            id:null,name:"",email:"",aadhaar:"",phno:"",address:"",pan:"",
        })
        setShowForm(false);
        setEdit(false);
    }

    const handleEdit=(user) => {
        setFormData(user);
        setEdit(true);
        setShowForm(true);
    }

    const handleDelete = (id) => {
        setUsers(users.filter((u) => u.id !== id))
    }

    const filteredUsers=users.filter((u) => (u.phno || "").toLowerCase().includes(search.toLowerCase()))

    const startIndex=(page-1) * usersPage;
    const currentUsers=filteredUsers.slice(
        startIndex,startIndex+usersPage
    )

    const totalPages=Math.ceil(filteredUsers.length/usersPage)

    return (
      <div className="container">
        <h1 className="title">USER DASHBOARD</h1>
        <div
          className="header"
          style={{ marginBottom: "20px", display: "flex" }}
        >
          <Form.Control
            className="search"
            placeholder="SEARCH PH NO"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          ></Form.Control>

          <Button
            className="create"
            variant="outline-primary"
            onClick={() => {
              setShowForm(true);
              setEdit(false);
              setFormData({
                id: null,
                name: "",
                email: "",
                aadhaar: "",
                phno: "",
                aadhaar: "",
                pan: "",
              });
            }}
          >
            CREATE USER
          </Button>
        </div>

        {showform && (
          <div className="formcontainer">
            <h1>{edit ? "EDIT USER" : "CREATE USER"}</h1>
            <FloatingLabel
              controlId="floatingInput"
              label="name"
              className="mb-3"
            >
              <Form.Control
                className="one"
                type="text"
                name="name"
                placeholder="name"
                value={formdata.name}
                onChange={handleChange}
              ></Form.Control>
            </FloatingLabel>
            <FloatingLabel
              controlId="floatingInput"
              label="E-mail"
              className="mb-3"
            >
              <Form.Control
                className="1"
                name="email"
                placeholder="email"
                value={formdata.email}
                onChange={handleChange}
              ></Form.Control>
            </FloatingLabel>
            <FloatingLabel
              controlId="floatingInput"
              label="Phone no"
              className="mb-3"
            >
              <Form.Control
                className="1"
                name="phno"
                placeholder="phone no"
                value={formdata.phno}
                onChange={handleChange}
              ></Form.Control>
            </FloatingLabel>
            <FloatingLabel
              controlId="floatingInput"
              label="Aadhaar no"
              className="mb-3"
            >
              <Form.Control
                className="1"
                name="aadhaar"
                placeholder="aadhaar"
                value={formdata.aadhaar}
                onChange={handleChange}
              ></Form.Control>
            </FloatingLabel>
            <FloatingLabel
              controlId="floatingInput"
              label="Address"
              className="mb-3"
            >
              <Form.Control
                className="1"
                name="address"
                placeholder="address"
                value={formdata.address}
                onChange={handleChange}
              ></Form.Control>
            </FloatingLabel>
            <FloatingLabel
              controlId="floatingInput"
              label="Pan card no"
              className="mb-3"
            >
              <Form.Control
                className="1"
                name="pan"
                placeholder="pan"
                value={formdata.pan}
                onChange={handleChange}
              ></Form.Control>
            </FloatingLabel>
            <div className="formbutton" style={{ marginTop: "10px" }}>
              <Button variant="outline-success" onClick={handleSave}>
                save
              </Button>

              <Button
                variant="outline-danger"
                onClick={() => setShowForm(false)}
              >
                cancel
              </Button>
            </div>
          </div>
        )}
        <div className="table-container">
          <Table className="table" striped bordered hover responsive>
            <thead
              className="tablehead"
              style={{ backgroundColor: "black", color: "white" }}
            >
              <tr>
                <th>U NO</th>
                <th>NAME</th>
                <th>EMAIL</th>
                <th>AADHAAR</th>
                <th>PHONE</th>
                <th>ADDRESS</th>
                <th>PAN NUMBER</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {currentUsers.map((u, index) => (
                <tr key={u.id}>
                  <td data-label="User NO : ">
                    {users.findIndex((user) => user.id === u.id) + 1}
                  </td>
                  <td data-label="NAME : ">{u.name}</td>
                  <td data-label="E-MAIL : ">{u.email}</td>
                  <td data-label="AADHAAR : ">{u.aadhaar}</td>
                  <td data-label="PH-NO : ">{u.phno}</td>
                  <td data-label="ADDRESS : ">{u.address}</td>
                  <td data-label="PAN-NO : ">{u.pan}</td>
                  <td>
                    <br></br>
                    <div style={{display:"flex"}}>
                      <Button
                        style={{ marginLeft: "6%" }}
                        variant="outline-warning"
                        onClick={() => handleEdit(u)}
                      >
                        EDIT
                      </Button>
                      <Button
                        style={{ marginLeft: "20%" }}
                        variant="outline-dark"
                        onClick={() => handleDelete(u.id)}
                      >
                        DELETE
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}

              {currentUsers.length === 0 && (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center" }}>
                    NO USERS FOUND
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </div>
        <div className="nextpage" style={{ marginTop: "15px" }}>
          {Array.from({ length: totalPages }, (_, i) => (
            <Button
              className="pagebutton"
              variant="outline-info"
              key={i}
              onClick={() => setPage(i + 1)}
              style={{
                padding: "6px 16px",
                marginRight: "5px",
              }}
            >
              {i + 1}
            </Button>
          ))}
        </div>
        <style>
          {`
`}
        </style>
      </div>
    );
}
export default App;