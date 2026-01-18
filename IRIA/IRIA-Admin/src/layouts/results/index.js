import { Box, MenuItem, Select, FormControl, InputLabel } from '@mui/material';
import DashboardLayout from 'examples/LayoutContainers/DashboardLayout';
import DashboardNavbar from 'examples/Navbars/DashboardNavbar';
import React, { useEffect, useState } from 'react';
import AptaTable from 'examples/AptaTable';
import MDTypography from 'components/MDTypography';
import axios from 'axios';
import { URL } from 'constants/constant';
import Swal from 'sweetalert2';
import { SearchInput } from 'layouts/speakers';
import MilitaryTechOutlinedIcon from '@mui/icons-material/MilitaryTechOutlined';

const Results = () => {
    const [results, setResults] = useState([]);
    const [search, setSearch] = useState('');
    const [dayFilter, setDayFilter] = useState('All Days'); // Day filter for Overall Results table
    const [filteredResults, setFilteredResults] = useState([]);

    const [allDays, setAllDays] = useState([]);

    const [overallToppers, setOverallToppers] = useState([]);
    const [dayWiseToppersGroups, setDayWiseToppersGroups] = useState([]);
    const [filteredToppers, setFilteredToppers] = useState([]);
    const [topperTableMode, setTopperTableMode] = useState('overall'); // 'overall' or 'dayWise'
    const [topperDayFilter, setTopperDayFilter] = useState('All Days'); // Day filter specifically for Toppers table

    const [dayNameToQuizDayIdMap, setDayNameToQuizDayIdMap] = useState(new Map());

    const getResults = async () => {
        try {
            const response = await axios.get(`${URL}/api/admin/quiz/overall-user`);
            if (response.data) {
                setResults(response.data.data);
            }
        } catch (err) {
            console.error("Error fetching overall quiz results:", err);
            Swal.fire("Error!", "Failed to fetch overall quiz results.", "error");
        }
    };

    const getAllDays = async () => {
        try {
            const response = await axios.get(`${URL}/api/admin/day`);
            if (response.data) {
                const data = response.data.data;
                setAllDays(data);

                const newMap = new Map();
                data.forEach(day => {
                    if (day.name && day._id) {
                        newMap.set(day.name, day._id);
                    }
                });
                setDayNameToQuizDayIdMap(newMap);
            }
        } catch (err) {
            console.error("Error fetching all days:", err);
            Swal.fire("Error!", "Failed to fetch day details.", "error");
        }
    };

    const getOverallToppers = async () => {
        try {
            const response = await axios.get(`${URL}/api/admin/quiz/overall-top-user`);
            if (response.data) {
                setOverallToppers(response.data.data);
            }
        } catch (err) {
            console.error("Error fetching overall toppers:", err);
            Swal.fire("Error!", "Failed to fetch overall toppers.", "error");
        }
    };

    const getDayWiseToppers = async () => {
        try {
            const response = await axios.get(`${URL}/api/admin/quiz/top-users`);
            if (response.data) {
                setDayWiseToppersGroups(response.data.data);
            }
        } catch (err) {
            console.error("Error fetching day-wise toppers:", err);
            Swal.fire("Error!", "Failed to fetch day-wise toppers.", "error");
        }
    };

    useEffect(() => {
        getResults();
        getAllDays();
        getOverallToppers();
        getDayWiseToppers();
    }, []);

    // Effect for filtering main results table
    useEffect(() => {
        let filtered = results;

        if (search) {
            filtered = filtered.filter(item =>
                item.fullName?.toLowerCase().includes(search.toLowerCase())
            );
        }

        if (dayFilter && dayFilter !== 'All Days') {
            filtered = filtered.filter(item =>
                item.day?.name === dayFilter
            );
        }
        setFilteredResults(filtered);
    }, [search, dayFilter, results]);

    // Effect for filtering toppers table
    useEffect(() => {
        let currentToppers = [];

        if (topperTableMode === 'overall') {
            currentToppers = overallToppers;
            currentToppers = currentToppers.filter(item =>
                item.fullName?.toLowerCase().includes(search.toLowerCase())
            );
        } else if (topperTableMode === 'dayWise') {
            let dayTopperList = [];
            if (topperDayFilter === 'All Days') { // Use topperDayFilter here
                dayTopperList = dayWiseToppersGroups.flatMap(group =>
                    group.topUsers.map(user => ({ ...user, quizDayId: group.quizDayId }))
                );
            } else {
                const selectedQuizDayId = dayNameToQuizDayIdMap.get(topperDayFilter); // Use topperDayFilter here
                if (selectedQuizDayId) {
                    const group = dayWiseToppersGroups.find(g => g.quizDayId === selectedQuizDayId);
                    if (group) {
                        dayTopperList = group.topUsers.map(user => ({ ...user, quizDayId: group.quizDayId }));
                    }
                }
            }
            currentToppers = dayTopperList.filter(item =>
                item.fullName?.toLowerCase().includes(search.toLowerCase())
            );
        }

        // Limit to top 10 entries for toppers table
        setFilteredToppers(currentToppers.slice(0, 10));
    }, [search, topperDayFilter, overallToppers, dayWiseToppersGroups, topperTableMode, dayNameToQuizDayIdMap, allDays]);


    return (
        <DashboardLayout>
            <DashboardNavbar />
            <SearchInput
                searchQuery={search}
                handleSearchChange={(e) => setSearch(e.target.value)}
            />
            {/* --- Toppers List Section (FIRST) --- */}
            <MDTypography variant="h4" mb={3} ml={2} mt={3}>Toppers List (Top 10)</MDTypography>
            <Box display="flex" gap={2} flexWrap="wrap" px={2} mt={2} alignItems="center">
                <FormControl size="small" sx={{ minWidth: 200 }}>
                    <InputLabel>View Toppers</InputLabel>
                    <Select
                        value={topperTableMode}
                        onChange={(e) => setTopperTableMode(e.target.value)}
                        label="View Toppers"
                        style={{ minHeight: 50 }}
                    >
                        <MenuItem value="overall">Overall Toppers</MenuItem>
                        <MenuItem value="dayWise">Day-wise Toppers</MenuItem>
                    </Select>
                </FormControl>

                {topperTableMode === 'dayWise' && (
                    <FormControl size="small" sx={{ minWidth: 200, ml: 'auto' }}>
                        <InputLabel>Filter by Day</InputLabel>
                        <Select
                            value={topperDayFilter} // Use topperDayFilter here
                            onChange={(e) => setTopperDayFilter(e.target.value)} // Set topperDayFilter here
                            label="Filter by Day"
                            style={{ minHeight: 50 }}
                        >
                            <MenuItem value="All Days">All Days</MenuItem>
                            {allDays.map((day, idx) => (
                                <MenuItem key={idx} value={day.name}>
                                    {day.name}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                )}
            </Box>

            <AptaTable
                columns={['Name', 'Day', 'Date', 'Time Taken', 'Total Answers', 'Correct Answers']}
                rows={filteredToppers?.map((item, idx) => {
                    const dayDetails = topperTableMode === 'dayWise' && item.quizDayId
                        ? allDays.find(d => d._id === item.quizDayId)
                        : item.day;

                    return {
                        // 'S.No.': (
                        //     <MDTypography variant="caption" display="flex" alignItems="center" gap={0.5}>
                        //         {/* Show icon for top 3 positions */}
                        //         {idx === 0 && <MilitaryTechOutlinedIcon fontSize="small" sx={{ color: 'gold' }} />}
                        //         {idx === 1 && <MilitaryTechOutlinedIcon fontSize="small" sx={{ color: 'silver' }} />}
                        //         {idx === 2 && <MilitaryTechOutlinedIcon fontSize="small" sx={{ color: '#CD7F32' }} />} {/* Bronze */}
                        //         {idx + 1}
                        //     </MDTypography>
                        // ),
                        Name: <MDTypography variant="caption">{item.fullName}</MDTypography>,
                        Day: <MDTypography variant="caption">{dayDetails?.name || ''}</MDTypography>,
                        Date: <MDTypography variant="caption">{dayDetails?.date ? new Date(dayDetails.date).toLocaleDateString() : ''}</MDTypography>,
                        'Time Taken': <MDTypography variant="caption">{item.timeTaken}</MDTypography>,
                        'Total Answers': <MDTypography variant="caption">{item.totalAnswers}</MDTypography>,
                        'Correct Answers': <MDTypography variant="caption">{item.correctAnswers}</MDTypography>,
                    };
                })}
            />
            {/* --- Overall Quiz Results Table (SECOND) --- */}
            <MDTypography variant="h4" mb={3} ml={2} mt={5}>Overall Quiz Results</MDTypography>
            <Box display="flex" gap={2} flexWrap="wrap" px={2} mt={2} alignItems="center">

                <FormControl size="small" sx={{ minWidth: 200, ml: 'auto' }}>
                    <InputLabel>Filter by Day</InputLabel>
                    <Select
                        value={dayFilter} // This filter specifically for Overall Results
                        onChange={(e) => setDayFilter(e.target.value)} // This filter specifically for Overall Results
                        label="Filter by Day"
                        style={{ minHeight: 50 }}
                    >
                        <MenuItem value="All Days">All Days</MenuItem>
                        {allDays.map((day, idx) => (
                            <MenuItem key={idx} value={day.name}>
                                {day.name}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </Box>

            <AptaTable
                columns={['Name', 'Day', 'Date', 'Time Taken', 'Total Answers', 'Correct Answers']}
                rows={filteredResults?.map((item, idx) => ({
                    // 'S.No.': (
                    //     <MDTypography variant="caption">{idx + 1}</MDTypography>
                    // ),
                    Name: <MDTypography variant="caption">{item.fullName}</MDTypography>,
                    Day: <MDTypography variant="caption">{item.day?.name}</MDTypography>,
                    Date: <MDTypography variant="caption">{item.day?.date ? new Date(item.day.date).toLocaleDateString() : ''}</MDTypography>,
                    'Time Taken': <MDTypography variant="caption">{item.timeTaken}</MDTypography>,
                    'Total Answers': <MDTypography variant="caption">{item.totalAnswers}</MDTypography>,
                    'Correct Answers': <MDTypography variant="caption">{item.correctAnswers}</MDTypography>,
                }))}
            />
        </DashboardLayout>
    );
};

export default Results;