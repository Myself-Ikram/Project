
import DashboardIcon from '../assets/img/sidebar/dashboard.png'
import PatientsIcon from '../assets/img/sidebar/patient.png'
import ReceptionistIcon from '../assets/img/sidebar/receptionist.png'
import CoordinatorIcon from '../assets/img/sidebar/coordinator.png'
import SettlementIcon from '../assets/img/sidebar/settlement.png'
import ProfileIcon from '../assets/img/sidebar/profile.png'
import QuestionIcon from '../assets/img/sidebar/questions.png'
import AgreementIcon from '../assets/img/sidebar/agreement.png'
const routes = [
  {
    path: '/app/dashboard', // the url
    icon: 'HomeIcon', // the component being exported from icons/index.js
    name: 'Dashboard', // name that appear in Sidebar
    img: DashboardIcon,

  },
  {
    path: '/app/patients', // the url
    icon: 'HomeIcon', // the component being exported from icons/index.js
    name: 'Patient List', // name that appear in Sidebar
    img: PatientsIcon,

  },

  {
    path: '/app/receptionist',
    icon: 'HomeIcon',
    name: 'Receptionist',
    img: ReceptionistIcon,

  },
  {
    path: '/app/coordinator',
    icon: 'HomeIcon',
    name: 'Coordinator',
    img: CoordinatorIcon,

  },

  {
    icon: 'HomeIcon',
    name: 'Settlements',
    img: SettlementIcon,
    routes: [
      {
        path: '/app/settlement',
        name: 'Overall',
      },
      {
        path: '/app/settlement/individual',
        name: 'Individual',
      },
    ],
  },
  {
    path: '/app/question', // the url
    icon: 'HomeIcon', // the component being exported from icons/index.js
    name: 'Questions', // name that appear in Sidebar
    img: QuestionIcon,

  },
  //  {
  //   path: '/app/agreement', // the url
  //   icon: 'HomeIcon', // the component being exported from icons/index.js
  //   name: 'Agreement', // name that appear in Sidebar
  //   img: AgreementIcon,

  // },
  {
    icon: 'HomeIcon',
    name: 'Profile',
    img: ProfileIcon,

    routes: [
      {
        path: '/app/hospital-profile',
        name: 'Hospital',
      },
      {
        path: '/app/doctor-profile',
        name: 'Doctor',
      },
    ],
  },

]




// // At the top of your file (e.g., routes.js or wherever you define routes)

// const routes = [
//   {
//     path: '/app/dashboard',
// icon: DashboardIcon,
//     name: 'Dashboard',
//   },
//   {
//     path: '/app/patients',
//     icon: PatientsIcon,
//     name: 'Patients',
//   },
//   {
//     path: '/app/receptionist',
//     icon: ReceptionistIcon,
//     name: 'Receptionist',
//   },
//   {
//     path: '/app/coordinator',
//     icon: CoordinatorIcon,
//     name: 'Coordinator',
//   },
//   {
//     icon: SettlementIcon,
//     name: 'Settlements',
//     routes: [
//       { path: '/app/settlement', name: 'Overall' },
//       { path: '/app/settlements/approved', name: 'Individual' },
//     ],
//   },
//   {
//     icon: ProfileIcon,
//     name: 'Profile',
//     routes: [
//       { path: '/app/hospital-profile', name: 'Hospital' },
//       { path: '/app/doctor-profile', name: 'Doctor' },
//     ],
//   },
// ]

export default routes