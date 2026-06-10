import React,  { useContext } from "react";

export function ExperienceInput(exp) {
    return(
            <div key={exp.id}>
                <input
                    type="text"
                    value={exp.company}
                    placeholder="Компания"
                    onChange={(e) => handleExperienceChange(exp.id, 'company', e.target.value)}
                />
                <input
                    type="text"
                    value={exp.role}
                    placeholder="Должность"
                    onChange={(e) => handleExperienceChange(exp.id, 'role', e.target.value)}
                />
                <input
                    type="text"
                    value={exp.years}
                    placeholder="Стаж"
                    onChange={(e) => handleExperienceChange(exp.id, 'years', e.target.value)}
                />
            </div>
    )
}