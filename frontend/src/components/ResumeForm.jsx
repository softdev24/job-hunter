import { useState, useReducer } from 'react'
import { Container, Row, Col, Form } from 'react-bootstrap'
import Editor from 'react-simple-wysiwyg';

function CreateResume({ formState, handleFormInput }) {
    return (
        <Form>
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
        </Form>
    )
}

export default CreateResume