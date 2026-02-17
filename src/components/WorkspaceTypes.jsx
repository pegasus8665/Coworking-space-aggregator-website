import React from 'react';
import TypeCard from './TypeCard';
import hotDeskImg from '../assets/images/workspace-hot-desk.png';
import cabinImg from '../assets/images/workspace-cabin.png';
import meetingImg from '../assets/images/workspace-meeting.png';
import virtualImg from '../assets/images/workspace-virtual.png';
import dedicatedImg from '../assets/images/workspace-dedicated.png';

const types = [
    {
        name: 'Hot Desk',
        image: hotDeskImg,
        description: 'Flexible desk in a shared open area. Just show up and get to work.'
    },
    {
        name: 'Dedicated Desk',
        image: dedicatedImg,
        description: 'Your own fixed desk in a shared office. Lockable storage included.'
    },
    {
        name: 'Private Cabin',
        image: cabinImg,
        description: 'Fully enclosed, lockable private office for your team.'
    },
    {
        name: 'Meeting Room',
        image: meetingImg,
        description: 'On-demand meeting rooms with AV equipment for presentations.'
    },
    {
        name: 'Virtual Office',
        image: virtualImg,
        description: 'Business address and mail handling without the physical space.'
    },
];

const WorkspaceTypes = () => {
    return (
        <section id="workspace-types" className="section container" style={{ backgroundColor: '#F1F5F9' }}>
            <div className="section__header">
                <h2 className="section__title">Workspace for Every Need</h2>
                <p className="section__subtitle">From flexible hot desks to private headquarters.</p>
            </div>

            <div className="grid grid--3">
                {types.map((type) => (
                    <TypeCard key={type.name} {...type} />
                ))}
            </div>
        </section>
    );
};

export default WorkspaceTypes;
