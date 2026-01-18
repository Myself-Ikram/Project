import React from 'react';

const DUMMY_TEAM_IMAGES = [
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1965&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
];

const teamMembers = [
  {
    image: DUMMY_TEAM_IMAGES[0],
    name: "Mr. Jhon Don",
    designation: "Digital Marketer",
  },
  {
    image: DUMMY_TEAM_IMAGES[1],
    name: "Mr. Jhon Don",
    designation: "Digital Marketer",
  },
  {
    image: DUMMY_TEAM_IMAGES[2],
    name: "Mr. Jhon Don",
    designation: "Digital Marketer",
  },
];

export default function TeamSection() {
  return (
    <section className="md:px-20 py-8">
      <h2 className="text-3xl font-bold text-black mb-10">Our Team</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {teamMembers.map((member, index) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-xl overflow-hidden"
          >
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-55 object-cover object-cover"
            />
         <div className="p-4 rounded-t-xl bg-white">
            <h3 className="text-xl font-semibold text-black">
                {member.name}
            </h3>
            <p className="text-gray-600 text-base">{member.designation}</p>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}
