import { useState, useReducer } from 'react'
import { Container, Row, Col, Form } from 'react-bootstrap'
import Editor from 'react-simple-wysiwyg';
import ViewResume from './components/ViewResume'
// import './App.css'

function App() {
  // const [html, setHtml] = useState('')

  const initFormState = {
    jobTitle: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    summary: ''
  }

  function formReducer(state, action){
    switch (action.type) {
      case 'JOB_TITLE':
        return {
          ...state,
          jobTitle: action.payload
        }
      case 'FIRST_NAME':
        return {
          ...state,
          firstName: action.payload
        }
      case 'LAST_NAME':
        return {
          ...state,
          lastName: action.payload
        }
      case 'EMAIL':
        return {
          ...state,
          email: action.payload
        }
      case 'PHONE':
        return {
          ...state,
          phone: action.payload
        }
      case 'SUMMARY':
        return {
          ...state,
          summary: action.payload
        }
    
      default:
        return state
    }
  }

  const [formState, dispatch] = useReducer(formReducer, initFormState)

  function handleFormInput(e, params){
    const { type } = params
    
    dispatch({ type, payload: e.target.value })
  }

  // function handleEditorOnChange(e){
  //   setHtml(e.target.value)
  // }

  return (
    <>
      <section>
        <Container>
          <Row>
            <Col className="p-3 bg-light">
              {/* <Form>
                <Form.Group>
                  <Form.Label>Wanted Job Title</Form.Label>
                  <Form.Control type="text" placeholder="e.g. Teacher" value={formState.jobTitle} onChange={(e)=>handleFormInput(e, { type: 'JOB_TITLE' })}></Form.Control>
                  <Form.Text className="text-muted">
                    We'll never share your email with anyone else
                  </Form.Text>
                </Form.Group>

                <Form.Group>
                  <Form.Label>
                    Upload Photo
                  </Form.Label>
                  <Form.Control type="file" placeholder='Upload Photo'></Form.Control>
                </Form.Group>

                <Form.Group>
                  <Form.Label>First Name</Form.Label>
                  <Form.Control type='text' placeholder='First Name' value={formState.firstName} onChange={(e)=>handleFormInput(e, { type: 'FIRST_NAME' })}></Form.Control>
                </Form.Group>

                <Form.Group>
                  <Form.Label>Last Name</Form.Label>
                  <Form.Control type='text' placeholder='Last Name' value={formState.lastName} onChange={(e)=>handleFormInput(e, { type: 'LAST_NAME' })}></Form.Control>
                </Form.Group>

                <Form.Group>
                  <Form.Label>Email</Form.Label>
                  <Form.Control type='text' placeholder='Email' value={formState.email} onChange={(e)=>handleFormInput(e, { type: 'EMAIL' })}></Form.Control>
                </Form.Group>

                <Form.Group>
                  <Form.Label>Phone</Form.Label>
                  <Form.Control type='text' placeholder='Phone' value={formState.phone} onChange={(e)=>handleFormInput(e, { type: 'PHONE' })}></Form.Control>
                </Form.Group>

                <Form.Group>
                  <Form.Label>Professional Summary</Form.Label>
                  <Editor value={formState.summary} onChange={(e)=>handleFormInput(e, { type: 'SUMMARY' })} />
                </Form.Group>
              </Form> */}
            </Col>
            <Col className="p-3 bg-secondary text-white">
              <ViewResume formState={formState} />
            </Col>
          </Row>
        </Container>
      </section>
    </>
  )
}

export default App
