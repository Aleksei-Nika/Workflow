import React,  { useContext,  } from "react";
import { CVContext } from "../context/CVContext";

import { ExperienceInput } from "./ExperienceInput";


export default function FromPanel() {

    const { state, dispatch } = CVContext();

    const handlePersonalInfoChange = (field, value) => {
        dispatch(
            {
                type: 'UPDATE_PERSONAL',
                paylaod: {field, value}
            }
        )
    }

    const handleExperienceChange = (id, field, value) => {
        dispatch(
            {
                type: 'UPDATE_EXPERIENCE',
                paylaod: {id, fiald, value}
            }
        )
    }

    const addExperience = () => {
        dispatch(
            {
                type: 'ADD_EXPERIENCE',
            }
        )
    }

    const SelectTheme = (theme) => {
        dispatch(
            {
                type: "SET_THEME",
                paylaod: theme
            }
        )
    }

    return (
        <div>
            <h2>Редактор резюме</h2>
            <div>
                <h3>Личная информация</h3>
                <input
                    type="text"
                    value={state.personalInfo.fullName}
                    placeholder="Полное имя"
                    onChange={(e) => handlePersonalInfoChange('fullName', e.target.value)}
                />
                <input
                    type="email"
                    value={state.personalInfo.email}
                    placeholder="Email"
                    onChange={(e) => handlePersonalInfoChange('email', e.target.value)}
                />
                <input
                    type="tel"
                    value={state.personalInfo.phone}
                    placeholder="Номер телефона"
                    onChange={(e) => handlePersonalInfoChange('phone', e.target.value)}
                />
                <input
                    type="text"
                    value={state.personalInfo.position}
                    placeholder="Номер телефона"
                    onChange={(e) => handlePersonalInfoChange('position', e.target.value)}
                />
            </div>
            <div>
                <h3>Опыт работы</h3>
                {state.experience.map(exp => (
                    <ExperienceInput exp={exp}/>
                ))}
                <button onClick={addExperience}>+ добавить место работы</button>
            </div>
            <div>
                <label>
                    Выберите тему
                    <select>
                        value={state.theme}
                        onChange={(e) => SelectTheme(e.value)}
                        <option value='classic'>Классическая</option>
                        <option value='dark'>Темная</option>
                    </select>
                </label>
                
            </div>
        </div>
    );
};