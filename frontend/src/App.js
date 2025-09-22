import logo from "./logo.svg";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Table from "react-bootstrap/Table";
import { useDispatch , useSelector } from 'react-redux';
import { React, useEffect , useState } from 'react';
import { listerUsers , addUser } from './actions/user.action';

function App() {
  const dispatch = useDispatch();
  const users = useSelector(state => state.user.users)
  useEffect(() => {
    dispatch(listerUsers());
  }, []);

  const[Email,setEmail]= useState('');
  const[Lastname,setNom]= useState('');
  const[Firstname,setPrenom]= useState('');
  const[Age,setAge]= useState('');
  
  const handleAddUser = async () => {

    console.log(Email);
    console.log(Lastname);
    console.log(Firstname);
    console.log(Age);

    const data = {
      Email,
      Lastname,
      Firstname,
      Age
    };

    await dispatch(addUser(data))
    await dispatch(listerUsers())

    setEmail('');
    setNom('');
    setPrenom('');
    setAge('');

  }

  return (
    <div>
      <Container>
        <Row>
          <Col>
            <form>
              <Form.Group className="mb-3" controlId="formGroupEmail">
                <Form.Label>Email address</Form.Label>
                <Form.Control type="email" value={Email} onChange={ (e)=>{ setEmail(e.target.value) } } placeholder="Enter email" />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formGroupLastName">
                <Form.Label>LastName</Form.Label>
                <Form.Control value={Lastname} onChange={ (e)=>{ setNom(e.target.value) } } placeholder="LastName" />
              </Form.Group>
              
              <Form.Group className="mb-3" controlId="formGroupFirstName">
                <Form.Label>FirstName</Form.Label>
                <Form.Control value={Firstname} onChange={ (e)=>{ setPrenom(e.target.value) } } placeholder="FirstName" />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formGroupAge">
                <Form.Label>Age</Form.Label>
                <Form.Control value={Age} onChange={ (e)=>{ setAge(e.target.value) } } placeholder="Age" />
              </Form.Group>
            </form>
            <div className="d-flex justify-content-center align-items-center">
              <Button variant="primary" onClick={handleAddUser}>Add user</Button>
            </div>
          </Col>

          <Col xs={8}>
            {
              users ? <Table striped bordered hover>
              <thead>
                <tr>
                  <th></th>
                  <th>Email</th>
                  <th>Last Name</th>
                  <th>First Name</th>
                  <th>Age</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {
                  users.map((user,index)=>
                    <tr key={index}>
                  <td>{index+1}</td>
                  <td>{user.Email}</td>
                  <td>{user.Lastname}</td>
                  <td>{user.Firstname}</td>
                  <td>{user.Age}</td>
                  <td>
                    <div className="d-grid gap-2">
                      <Button variant="primary" size="sm">
                        Modifier
                      </Button>
                      <Button variant="danger" size="sm">
                        Supprimer
                      </Button>
                    </div>
                  </td>
                </tr>
                )
                }
                

              </tbody>
            </Table>
            :'Aucun user trouvé'
            }
            
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default App;
