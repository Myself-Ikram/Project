import { Box, Button, ButtonGroup, Card, Checkbox, Dialog, DialogActions, DialogContent, DialogTitle, FormControl, FormControlLabel, Grid, Icon, InputLabel, MenuItem, Select, TextField, Typography } from '@mui/material'
import MDTypography from 'components/MDTypography'
import DashboardLayout from 'examples/LayoutContainers/DashboardLayout'
import DashboardNavbar from 'examples/Navbars/DashboardNavbar'
import React, { useEffect, useState } from 'react'
import AptaTable from 'examples/AptaTable'

const categories = [
    {
        name: "IT Sales",
        createdAt: "2024-11-13T10:30:00Z"
    },
    {
        name: "Marketing",
        createdAt: "2024-10-22T14:45:00Z"
    },
    {
        name: "Human Resources",
        createdAt: "2024-09-18T09:15:00Z"
    },
    {
        name: "Finance",
        createdAt: "2024-08-10T16:00:00Z"
    },
    {
        name: "Customer Support",
        createdAt: "2024-07-05T11:20:00Z"
    },
    {
        name: "Product Development",
        createdAt: "2024-06-25T13:35:00Z"
    },
    {
        name: "Operations",
        createdAt: "2024-05-30T08:50:00Z"
    }
];



function Categories() {
    const [details, setDetails] = useState({
        name: "",
    })
    const [open, setOpen] = useState(false);
    const [roleType, setRoleType] = useState('add')
    const handleOpen = (type, item) => {
        setRoleType(type)
        setDetails(item)
        setOpen(true)
    };
    const handleClose = () => setOpen(false);

    const handleSave = (data) => {
        console.log("Form Data:", data);
    };
    return (
        <DashboardLayout>
            <DashboardNavbar />

            {/* Body */}
            <Box display={'flex'} mb={3} justifyContent={'end'}>
                <Button style={{ color: 'white' }} startIcon={<Icon>add</Icon>}
                    onClick={() => handleOpen('add', {
                        name: "",
                    })}
                    variant='contained'  >Add Category</Button>
            </Box>
            <AptaTable
                columns={['name', 'actions']}
                rows={
                    categories?.map((item, index) => ({
                        name: <MDTypography component="a" href="#" variant="caption" color="text" fontWeight="medium">
                            {item?.name}
                        </MDTypography>,
                        // created: <MDTypography component="a" href="#" variant="caption" color="text" fontWeight="medium">
                        //     {item?.createdAt?.slice(0, 10)}
                        // </MDTypography>,
                        actions:
                            <ButtonGroup size='small'>
                                <Button color='info'
                                    onClick={() => handleOpen('edit', item)}
                                >
                                    <Icon color='info' >edit</Icon>
                                </Button>
                                <Button color="error">
                                    <Icon color='error'>delete</Icon>
                                </Button>
                            </ButtonGroup>
                    }))
                }


            />
            <InputFormModal open={open} onClose={handleClose} onSave={handleSave} details={details} type={roleType} />

        </DashboardLayout>
    )
}

export default Categories


const InputFormModal = ({ open, onClose, onSave, details, type }) => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        mobile: "",
        password: "",
        role: "",

    });
    useEffect(() => {
        if (details) {
            setFormData(details)
        }
    }, [details])

    // Handle form input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    // Handle save action
    const handleSave = () => {
        onSave(formData);
        onClose();
    };

    return (
        <Dialog open={open} onClose={onClose}>
            <DialogTitle>{type === 'add' ? 'Add Category' : 'Edit Category'}</DialogTitle>
            <DialogContent>
                <Box component="form" noValidate autoComplete="off" sx={{ mt: 2 }}>
                    <TextField
                        label="Name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        fullWidth
                        margin="normal"
                    />
                </Box>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose} color="primary">
                    Cancel
                </Button>
                <Button onClick={handleSave} style={{ color: "white" }} color="primary" variant="contained">
                    Save
                </Button>
            </DialogActions>
        </Dialog>
    );
};




