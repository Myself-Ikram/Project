import axios from 'axios';
import { SERVER } from '@/constants/constants';

export const committeeApi = async () => {
    const data = await axios.get(`${SERVER}/admin/organization`)
        .then(response => {
            return response.data.data;
        })
        .catch(error => {
            console.error('Error fetching committee data:', error);
            return null
        });
    return data
}

export const exhibitorApi = async () => {
    const data = await axios.get(`${SERVER}/admin/exhibitor`)
        .then(response => {
            return response.data.data;
        })
        .catch(error => {
            console.error('Error fetching exhibitor data:', error);
            return null
        });
    return data
}

export const speakerApi = async () => {
    const data = await axios.get(`${SERVER}/iria/schedule/speaker`)
        .then(response => {

            return response.data.data;
        })
        .catch(error => {
            console.error('Error fetching speaker data:', error);
            return null
        });
    return data
}

export const delegatesApi = async () => {
    console.log();

    const data = await axios.get(`${SERVER}/iria/schedule/delegate`)
        .then(response => {
            return response.data.data;
        })
        .catch(error => {
            console.error('Error fetching delegates data:', error?.response?.data || error.message);
            return null
        });
    return data
}
export const delegatesAllApi = async () => {
    console.log();

    const data = await axios.get(`${SERVER}/admin/iria/get-all-users`)
        .then(response => {
            return response.data.data?.allUsers;
        })
        .catch(error => {
            console.error('Error fetching delegates data:', error?.response?.data || error.message);
            return null
        });
    return data
}

export const downloadsApi = async () => {
    const data = await axios.get(`${SERVER}/admin/downloads`)
        .then(response => {
            return response.data.data;
        })
        .catch(error => {
            console.error('Error fetching downloads data:', error);
            return null
        });
    return data
}


export const linkApi = async () => {
    const data = await axios.get(`${SERVER}/admin/quicklink`)
        .then(response => {
            return response.data.data;
        })
        .catch(error => {
            console.error('Error fetching quick links data:', error);
            return null
        });
    return data
}

export const daysApi = async () => {
    const data = await axios.get(`${SERVER}/admin/day`)
        .then(response => {
            return response.data.data;
        })
        .catch(error => {
            console.error('Error fetching days data:', error);
            return null
        });
    return data
}


export const questionsApi = async (id) => {
    const data = await axios.get(`${SERVER}/admin/quiz/today-quiz/${id}`)
        .then(response => {
            return response.data.data;
        })
        .catch(error => {
            console.error('Error fetching questions data:', error);
            return null
        });
    return data
}

export const availabilityApi = async (userId, quizDayId) => {
    const data = await axios.post(`${SERVER}/admin/quiz/check-availability`, { userId, quizDayId })
        .then(response => {
            return response.data.success;
        })
        .catch(error => {
            console.error('Error fetching questions data:', error);
            return null
        });
    return data
}
export const overallResultApi = async () => {
    const data = await axios.get(`${SERVER}/admin/quiz/overall-top-user`)
        .then(response => {
            return response.data.data;
        })
        .catch(error => {
            console.error('Error fetching results data:', error);
            return null
        });
    return data
}

export const dayResultApi = async (dayId) => {

    const data = await axios.get(`${SERVER}/admin/quiz/top-users`)
        .then(response => {
            return response.data.data?.find(i => i?.quizDayId === dayId)?.topUsers;
        })
        .catch(error => {
            console.error('Error fetching results data:', error);
            return null
        });
    return data
}

export const abstractApi = async () => {
    const data = await axios.get(`${SERVER}/admin/abstract`)
        .then(response => {
            return response.data.data?.[0]
        })
        .catch(error => {
            console.error('Error fetching results data:', error);
            return null
        });
    return data
}