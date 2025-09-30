import React, { useCallback, useMemo } from 'react';
import ReactFlow, {
    Controls,
    Background,
    useNodesState,
    useEdgesState,
    addEdge,
    Handle,
    Position,
} from 'reactflow';

import 'reactflow/dist/style.css';
import { FaReact, FaHtml5, FaCss3Alt, FaJs, FaAngular } from 'react-icons/fa';
import { SiNextdotjs, SiTailwindcss, SiTypescript, SiFlutter } from 'react-icons/si';

const IconNode = ({ data }) => {
    return (
        <div className="p-2 bg-gray-800 rounded-full flex items-center justify-center text-white shadow-lg">
            <Handle type="target" position={Position.Top} />
            {data.icon}
            <Handle type="source" position={Position.Bottom} />
        </div>
    );
};

const skillIcons = {
    angular: <FaAngular size={30} />,
    next: <SiNextdotjs size={30} />,
    react: <FaReact size={30} />,
    html: <FaHtml5 size={30} />,
    flutter: <SiFlutter size={30} />,
    css: <FaCss3Alt size={30} />,
    tailwind: <SiTailwindcss size={30} />,
    ts: <SiTypescript size={30} />,
    js: <FaJs size={30} />,
};

const initialNodes = [
    { id: 'skills', type: 'default', data: { label: 'Skills' }, position: { x: 400, y: 300 } },

    { id: 'angular', type: 'icon', data: { icon: skillIcons.angular }, position: { x: 150, y: 100 } },
    { id: 'next', type: 'icon', data: { icon: skillIcons.next }, position: { x: 150, y: 200 } },
    { id: 'react', type: 'icon', data: { icon: skillIcons.react }, position: { x: 150, y: 300 } },
    { id: 'html', type: 'icon', data: { icon: skillIcons.html }, position: { x: 150, y: 400 } },
    { id: 'flutter', type: 'icon', data: { icon: skillIcons.flutter }, position: { x: 150, y: 500 } },

    { id: 'css', type: 'icon', data: { icon: skillIcons.css }, position: { x: 650, y: 100 } },
    { id: 'tailwind', type: 'icon', data: { icon: skillIcons.tailwind }, position: { x: 650, y: 200 } },
    { id: 'ts', type: 'icon', data: { icon: skillIcons.ts }, position: { x: 650, y: 300 } },
    { id: 'js', type: 'icon', data: { icon: skillIcons.js }, position: { x: 650, y: 400 } },
];

const initialEdges = [
    { id: 'e1', source: 'skills', target: 'angular', animated: true },
    { id: 'e2', source: 'skills', target: 'next', animated: true },
    { id: 'e3', source: 'skills', target: 'react', animated: true },
    { id: 'e4', source: 'skills', target: 'html', animated: true },
    { id: 'e5', source: 'skills', target: 'flutter', animated: true },
    { id: 'e6', source: 'skills', target: 'css', animated: true },
    { id: 'e7', source: 'skills', target: 'tailwind', animated: true },
    { id: 'e8', source: 'skills', target: 'ts', animated: true },
    { id: 'e9', source: 'skills', target: 'js', animated: true },
];

const SkillFlow = () => {
    const [nodes, , onNodesChange] = useNodesState(initialNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

    const onConnect = useCallback(
        (params) => setEdges((eds) => addEdge({ ...params, animated: true }, eds)),
        [setEdges]
    );

    const nodeTypes = useMemo(() => ({ icon: IconNode }), []);

    return (
        <div style={{ width: '100%', height: '600px' }}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                nodeTypes={nodeTypes}
                fitView
            >
                <Controls />
                <Background color="#333" gap={20} />
            </ReactFlow>
        </div>
    );
};

export default SkillFlow;