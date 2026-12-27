import React from 'react';
import { motion } from 'framer-motion';

const courses = [
    {
        title: "B.Tech in Computer Science Engineering",
        place: "Invertis University, Bareilly",
        date: "2022 to 2025"
    },
    {
        title: "Diploma in Geology",
        place: "Aligarh Muslim University, Aligarh",
        date: "2019 to 2022",
        detail: "Physical geology, mineralogy, petrology, structural geology, stratigraphy and geomorphology."
    }
];

const Education = () => (
    <section id="education" className="py-24 relative z-10">
        <div className="container-custom max-w-4xl">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-12 text-center"
            >
                <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white tracking-tight">Education</h2>
                <div className="h-1 w-20 bg-accent mx-auto rounded-full opacity-50"></div>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
                {courses.map((course) => (
                    <div key={course.title} className="p-8 rounded-2xl bg-[#0a0a0f]/80 border border-white/5">
                        <p className="font-mono text-xs text-accent mb-3">{course.date}</p>
                        <h3 className="text-xl font-bold text-white mb-2">{course.title}</h3>
                        <p className="text-secondary">{course.place}</p>
                        {course.detail && <p className="text-secondary text-sm mt-4 leading-relaxed">{course.detail}</p>}
                    </div>
                ))}
            </div>
        </div>
    </section>
);

export default Education;
