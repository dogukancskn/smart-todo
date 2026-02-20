import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import { addTodo } from '../store/todoSlice';
import { Box, Button, TextField } from '@mui/material';


const validationSchema = Yup.object({
    text: Yup.string()
        .trim()
        .min(3, 'Min 3 karakter')
        .required("Boş bırakılamaz")
})
function TodoForm() {
    const dispatch = useDispatch();
    const formik = useFormik({
        initialValues: { text: "" },
        validationSchema,
        onSubmit: (values, { resetForm }) => {
            dispatch(addTodo(values.text));
            resetForm()
        }
    })

    return (
        <Box component="form" onSubmit={formik.handleSubmit} mt={2}>
            <TextField
                fullWidth
                name='text'
                label="Yeni Görev..."
                value={formik.values.text}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.text && Boolean(formik.errors.text)}
                helperText={formik.touched.text && formik.errors.text}
            />

            <Button
                type='submit'
                variant='contained'
                fullWidth
                sx={{ mt: 2 }}>

                Ekle
            </Button>
        </Box>
    )
}

export default TodoForm