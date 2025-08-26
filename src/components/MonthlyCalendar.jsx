'use client'
import React, { useState, useEffect } from 'react'
import { HDate, HebrewCalendar, Sedra, Location } from '@hebcal/core'
import '@hebcal/locales/es'
import '@hebcal/cities'
const ciudad = Location.lookup('Santiago');



// Simplified weekdays and months
const diasSemana = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']
const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']

function getParashaForDate(date) {
  if (date.getDay() !== 6) return ''
  const hdate = new HDate(date)
  const sedra = new Sedra(hdate.getFullYear(), false) // false = fuera de Israel
  const parshaArr = sedra.get(hdate)
  return (parshaArr && parshaArr.length > 0) ? parshaArr.join(' - ') : null
}


export default function MonthlyCalendar() {
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth())
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear())
  function anosHebreosDelMes() {
    // mes: base 0 (enero = 0)
    const primero = new Date(currentYear, currentMonth, 1)
    const ultimo = new Date(currentYear, currentMonth + 1, 0) // último día del mes
    const ano1 = new HDate(primero).getFullYear()
    const ano2 = new HDate(ultimo).getFullYear()
    return ano1 === ano2
      ? `${ano1}`
      : `${ano1}-${ano2}`
  }
  const [anoHebreo, setAnoHebreo] = useState(anosHebreosDelMes())
  const [days, setDays] = useState([])


  function getEventsForDate(jsDate, evs) {
    const hdate = new HDate(jsDate)
    const abs = hdate.abs
    return evs.filter(ev => ev.getDate().abs === abs)
  }
  // Build calendar grid
  useEffect(() => {
    const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay()
    const lastDate = new Date(currentYear, currentMonth + 1, 0).getDate()
    const arr = []

    // Obtener todos los eventos del mes
    // Weekday headers

    diasSemana.forEach(name => arr.push({ type: 'header', value: name }))
    // Empty cells
    for (let i = 0; i < firstDayIndex; i++) arr.push({ type: 'empty' })
    // Day cells
    for (let d = 1; d <= lastDate; d++) {
      const date = new Date(currentYear, currentMonth, d)
      const hd = new HDate(date)
      const hebrew = `${hd.getDate()} ${hd.getMonthName()}`
      // Events excluding parashah

      const evs = HebrewCalendar.calendar({
        start: date,       // inicio del rango
        end: date,       // fin del rango (mismo día)
        sedrot: true,         // parashá semanal
        yomTov: true,         // festividades
        roshChodesh: true,         // inicios de mes 
        omer: true,
        candlelighting: true,   // encendido de velas
        havdalah: true,         // havdalá
        location: ciudad,
        locale: 'es',
      })



      arr.push({
        type: 'day',
        value: d,
        hebrew,
        eventos: evs.map(ev => ev.render('es'))
      })
    }

    setDays(arr)
  }, [currentMonth, currentYear, anoHebreo])

  // Month navigation
  const prevMonth1 = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11)
      setCurrentYear(y => y - 1)
    } else {
      setCurrentMonth(m => m - 1)
    }
  }
  const nextMonth1 = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0)
      setCurrentYear(y => y + 1)
    } else {
      setCurrentMonth(m => m + 1)
    }
  }

  const prevMonth = () => {
    prevMonth1()
    setAnoHebreo(anosHebreosDelMes())
  }
  const nextMonth = () => {
    nextMonth1()
    setAnoHebreo(anosHebreosDelMes())
  }


  return (
    <div className="lg:flex lg:h-full lg:flex-col">
      <header className="flex items-center justify-between border-b border-gray-200 px-6 py-4 lg:flex-none">
        <button onClick={prevMonth} className="ml-6 rounded-md   px-3 py-2 text-sm font-semibold text-teal-500 shadow-xs  hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-600"
        >  ← Mes Anterior</button>
        <h2 className='text-2xl font-bold'>{`${meses[currentMonth]} ${currentYear} `}</h2>
        <button onClick={nextMonth} className="ml-6 rounded-md   px-3 py-2 text-sm font-semibold text-teal-500 shadow-xs hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-600">Mes Siguiente →</button>
      </header>

      <h3 className='text-2xl text-center font-bold  mb-4'>{` ${anoHebreo}`}</h3>

      <div className='grid grid-cols-7 gap-2'>
        {days.map((day, idx) => (
          <div key={idx} className={`p-2  rounded text-center ${day.type === 'header' ? 'font-semibold bg-zinc-400 text-white' : 'border border-zinc-300'}`}>
            {day.type === 'header'
              ? day.value
              : (
                <>
                  <div>{day.value}</div>
                  {day.hebrew && <div className='text-xs mt-1'>{day.hebrew}</div>}
                  {day.parasha && <div className='text-xs font-medium mt-1'>Parasha: {day.parasha}</div>}
                  {day.eventos && day.eventos.length > 0 && (
                    <div className='text-xs mt-1 whitespace-pre-line'>
                      {day.eventos
                        .map(evt =>
                          evt
                            .replace('Iluminación de velas', '🕯️')
                            .replace('Rosh Jodesh', '🌙')
                            .replace('Havdalah', '🌿🍷🔥')
                            .replace('El ayuno', '🕎 Ayuno')
                        )
                        .join('\n')}
                    </div>
                  )}

                </>
              )}
          </div>
        ))}
      </div>
    </div>
  )
}
