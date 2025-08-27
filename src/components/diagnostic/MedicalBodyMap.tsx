'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface BodyMapProps {
  selectedAreas: string[]
  onAreaSelect: (areas: string[]) => void
  locale: string
  className?: string
}

interface BodyRegion {
  id: string
  name: { en: string; es: string }
  pathData: string
  position: { x: number; y: number }
  color: string
  medicalTerms: { en: string; es: string }
}

const bodyRegions: BodyRegion[] = [
  {
    id: 'head_neck',
    name: { en: 'Head & Neck', es: 'Cabeza y Cuello' },
    pathData: 'M200,30 C210,25 220,30 220,45 C220,60 210,65 200,65 C190,65 180,60 180,45 C180,30 190,25 200,30 Z',
    position: { x: 200, y: 45 },
    color: '#f59e0b',
    medicalTerms: { en: 'Cervical Spine', es: 'Columna Cervical' }
  },
  {
    id: 'shoulder_left',
    name: { en: 'Left Shoulder', es: 'Hombro Izquierdo' },
    pathData: 'M150,75 C140,70 130,75 128,85 C130,95 140,100 150,95 C160,90 162,80 150,75 Z',
    position: { x: 145, y: 85 },
    color: '#ef4444',
    medicalTerms: { en: 'Glenohumeral Joint', es: 'Articulación Glenohumeral' }
  },
  {
    id: 'shoulder_right',
    name: { en: 'Right Shoulder', es: 'Hombro Derecho' },
    pathData: 'M250,75 C260,70 270,75 272,85 C270,95 260,100 250,95 C240,90 238,80 250,75 Z',
    position: { x: 255, y: 85 },
    color: '#ef4444',
    medicalTerms: { en: 'Glenohumeral Joint', es: 'Articulación Glenohumeral' }
  },
  {
    id: 'chest_upper',
    name: { en: 'Upper Chest', es: 'Pecho Superior' },
    pathData: 'M170,80 C165,75 165,70 170,65 L230,65 C235,70 235,75 230,80 L230,120 C230,125 225,130 220,130 L180,130 C175,130 170,125 170,120 Z',
    position: { x: 200, y: 97 },
    color: '#10b981',
    medicalTerms: { en: 'Thoracic Region', es: 'Región Torácica' }
  },
  {
    id: 'arm_left',
    name: { en: 'Left Arm', es: 'Brazo Izquierdo' },
    pathData: 'M140,95 C135,95 130,100 130,110 L130,160 C130,165 135,170 140,170 C145,170 150,165 150,160 L150,110 C150,100 145,95 140,95 Z',
    position: { x: 140, y: 132 },
    color: '#8b5cf6',
    medicalTerms: { en: 'Humerus', es: 'Húmero' }
  },
  {
    id: 'arm_right',
    name: { en: 'Right Arm', es: 'Brazo Derecho' },
    pathData: 'M260,95 C265,95 270,100 270,110 L270,160 C270,165 265,170 260,170 C255,170 250,165 250,160 L250,110 C250,100 255,95 260,95 Z',
    position: { x: 260, y: 132 },
    color: '#8b5cf6',
    medicalTerms: { en: 'Humerus', es: 'Húmero' }
  },
  {
    id: 'elbow_left',
    name: { en: 'Left Elbow', es: 'Codo Izquierdo' },
    pathData: 'M130,165 C125,160 120,165 120,175 C120,185 125,190 130,185 C140,180 140,170 130,165 Z',
    position: { x: 128, y: 175 },
    color: '#f97316',
    medicalTerms: { en: 'Olecranon', es: 'Olécranon' }
  },
  {
    id: 'elbow_right',
    name: { en: 'Right Elbow', es: 'Codo Derecho' },
    pathData: 'M270,165 C275,160 280,165 280,175 C280,185 275,190 270,185 C260,180 260,170 270,165 Z',
    position: { x: 272, y: 175 },
    color: '#f97316',
    medicalTerms: { en: 'Olecranon', es: 'Olécranon' }
  },
  {
    id: 'forearm_left',
    name: { en: 'Left Forearm', es: 'Antebrazo Izquierdo' },
    pathData: 'M128,185 C123,185 118,190 118,200 L118,240 C118,245 123,250 128,250 C133,250 138,245 138,240 L138,200 C138,190 133,185 128,185 Z',
    position: { x: 128, y: 217 },
    color: '#06b6d4',
    medicalTerms: { en: 'Radius & Ulna', es: 'Radio y Cúbito' }
  },
  {
    id: 'forearm_right',
    name: { en: 'Right Forearm', es: 'Antebrazo Derecho' },
    pathData: 'M272,185 C277,185 282,190 282,200 L282,240 C282,245 277,250 272,250 C267,250 262,245 262,240 L262,200 C262,190 267,185 272,185 Z',
    position: { x: 272, y: 217 },
    color: '#06b6d4',
    medicalTerms: { en: 'Radius & Ulna', es: 'Radio y Cúbito' }
  },
  {
    id: 'wrist_left',
    name: { en: 'Left Wrist', es: 'Muñeca Izquierda' },
    pathData: 'M118,245 C113,240 108,245 108,255 C108,265 113,270 118,265 C128,260 128,250 118,245 Z',
    position: { x: 118, y: 255 },
    color: '#ec4899',
    medicalTerms: { en: 'Radiocarpal Joint', es: 'Articulación Radiocarpiana' }
  },
  {
    id: 'wrist_right',
    name: { en: 'Right Wrist', es: 'Muñeca Derecha' },
    pathData: 'M282,245 C287,240 292,245 292,255 C292,265 287,270 282,265 C272,260 272,250 282,245 Z',
    position: { x: 282, y: 255 },
    color: '#ec4899',
    medicalTerms: { en: 'Radiocarpal Joint', es: 'Articulación Radiocarpiana' }
  },
  {
    id: 'hand_left',
    name: { en: 'Left Hand', es: 'Mano Izquierda' },
    pathData: 'M100,270 C95,265 90,270 90,280 C90,290 95,295 100,290 L125,290 C130,295 135,290 135,280 C135,275 130,270 125,270 Z',
    position: { x: 112, y: 280 },
    color: '#84cc16',
    medicalTerms: { en: 'Metacarpals', es: 'Metacarpianos' }
  },
  {
    id: 'hand_right',
    name: { en: 'Right Hand', es: 'Mano Derecha' },
    pathData: 'M300,270 C305,265 310,270 310,280 C310,290 305,295 300,290 L275,290 C270,295 265,290 265,280 C265,275 270,270 275,270 Z',
    position: { x: 288, y: 280 },
    color: '#84cc16',
    medicalTerms: { en: 'Metacarpals', es: 'Metacarpianos' }
  },
  {
    id: 'spine_upper',
    name: { en: 'Upper Back', es: 'Espalda Alta' },
    pathData: 'M185,130 L215,130 L215,180 L185,180 Z',
    position: { x: 200, y: 155 },
    color: '#3b82f6',
    medicalTerms: { en: 'Thoracic Spine', es: 'Columna Torácica' }
  },
  {
    id: 'spine_lower',
    name: { en: 'Lower Back', es: 'Espalda Baja' },
    pathData: 'M190,180 L210,180 L210,220 L190,220 Z',
    position: { x: 200, y: 200 },
    color: '#dc2626',
    medicalTerms: { en: 'Lumbar Spine', es: 'Columna Lumbar' }
  },
  {
    id: 'hip_left',
    name: { en: 'Left Hip', es: 'Cadera Izquierda' },
    pathData: 'M175,220 C170,215 165,220 165,230 C165,240 170,245 175,240 C185,235 185,225 175,220 Z',
    position: { x: 172, y: 230 },
    color: '#f59e0b',
    medicalTerms: { en: 'Acetabulum', es: 'Acetábulo' }
  },
  {
    id: 'hip_right',
    name: { en: 'Right Hip', es: 'Cadera Derecha' },
    pathData: 'M225,220 C230,215 235,220 235,230 C235,240 230,245 225,240 C215,235 215,225 225,220 Z',
    position: { x: 228, y: 230 },
    color: '#f59e0b',
    medicalTerms: { en: 'Acetabulum', es: 'Acetábulo' }
  },
  {
    id: 'thigh_left',
    name: { en: 'Left Thigh', es: 'Muslo Izquierdo' },
    pathData: 'M170,240 C165,240 160,245 160,255 L160,300 C160,305 165,310 170,310 C175,310 180,305 180,300 L180,255 C180,245 175,240 170,240 Z',
    position: { x: 170, y: 275 },
    color: '#8b5cf6',
    medicalTerms: { en: 'Femur', es: 'Fémur' }
  },
  {
    id: 'thigh_right',
    name: { en: 'Right Thigh', es: 'Muslo Derecho' },
    pathData: 'M230,240 C235,240 240,245 240,255 L240,300 C240,305 235,310 230,310 C225,310 220,305 220,300 L220,255 C220,245 225,240 230,240 Z',
    position: { x: 230, y: 275 },
    color: '#8b5cf6',
    medicalTerms: { en: 'Femur', es: 'Fémur' }
  },
  {
    id: 'knee_left',
    name: { en: 'Left Knee', es: 'Rodilla Izquierda' },
    pathData: 'M160,305 C155,300 150,305 150,315 C150,325 155,330 160,325 C170,320 170,310 160,305 Z',
    position: { x: 160, y: 315 },
    color: '#ef4444',
    medicalTerms: { en: 'Patellofemoral Joint', es: 'Articulación Patelofemoral' }
  },
  {
    id: 'knee_right',
    name: { en: 'Right Knee', es: 'Rodilla Derecha' },
    pathData: 'M240,305 C245,300 250,305 250,315 C250,325 245,330 240,325 C230,320 230,310 240,305 Z',
    position: { x: 240, y: 315 },
    color: '#ef4444',
    medicalTerms: { en: 'Patellofemoral Joint', es: 'Articulación Patelofemoral' }
  },
  {
    id: 'shin_left',
    name: { en: 'Left Shin', es: 'Espinilla Izquierda' },
    pathData: 'M162,325 C157,325 152,330 152,340 L152,380 C152,385 157,390 162,390 C167,390 172,385 172,380 L172,340 C172,330 167,325 162,325 Z',
    position: { x: 162, y: 357 },
    color: '#06b6d4',
    medicalTerms: { en: 'Tibia & Fibula', es: 'Tibia y Peroné' }
  },
  {
    id: 'shin_right',
    name: { en: 'Right Shin', es: 'Espinilla Derecha' },
    pathData: 'M238,325 C243,325 248,330 248,340 L248,380 C248,385 243,390 238,390 C233,390 228,385 228,380 L228,340 C228,330 233,325 238,325 Z',
    position: { x: 238, y: 357 },
    color: '#06b6d4',
    medicalTerms: { en: 'Tibia & Fibula', es: 'Tibia y Peroné' }
  },
  {
    id: 'ankle_left',
    name: { en: 'Left Ankle', es: 'Tobillo Izquierdo' },
    pathData: 'M152,385 C147,380 142,385 142,395 C142,405 147,410 152,405 C162,400 162,390 152,385 Z',
    position: { x: 152, y: 395 },
    color: '#ec4899',
    medicalTerms: { en: 'Talocrural Joint', es: 'Articulación Talocrural' }
  },
  {
    id: 'ankle_right',
    name: { en: 'Right Ankle', es: 'Tobillo Derecho' },
    pathData: 'M248,385 C253,380 258,385 258,395 C258,405 253,410 248,405 C238,400 238,390 248,385 Z',
    position: { x: 248, y: 395 },
    color: '#ec4899',
    medicalTerms: { en: 'Talocrural Joint', es: 'Articulación Talocrural' }
  },
  {
    id: 'foot_left',
    name: { en: 'Left Foot', es: 'Pie Izquierdo' },
    pathData: 'M125,410 C120,405 115,410 115,420 C115,430 120,435 125,430 L170,430 C175,435 180,430 180,420 C180,415 175,410 170,410 Z',
    position: { x: 147, y: 420 },
    color: '#84cc16',
    medicalTerms: { en: 'Metatarsals', es: 'Metatarsianos' }
  },
  {
    id: 'foot_right',
    name: { en: 'Right Foot', es: 'Pie Derecho' },
    pathData: 'M275,410 C280,405 285,410 285,420 C285,430 280,435 275,430 L230,430 C225,435 220,430 220,420 C220,415 225,410 230,410 Z',
    position: { x: 253, y: 420 },
    color: '#84cc16',
    medicalTerms: { en: 'Metatarsals', es: 'Metatarsianos' }
  }
]

export default function MedicalBodyMap({ 
  selectedAreas, 
  onAreaSelect, 
  locale, 
  className = '' 
}: BodyMapProps) {
  const [hoveredArea, setHoveredArea] = useState<string | null>(null)
  const [showMedicalTerms, setShowMedicalTerms] = useState(false)

  const handleAreaClick = (areaId: string) => {
    const newSelection = selectedAreas.includes(areaId)
      ? selectedAreas.filter(id => id !== areaId)
      : [...selectedAreas, areaId]
    onAreaSelect(newSelection)
  }

  const getAreaColor = (region: BodyRegion) => {
    if (selectedAreas.includes(region.id)) {
      return '#dc2626' // Red for selected areas
    }
    if (hoveredArea === region.id) {
      return '#2563eb' // Blue for hover
    }
    return region.color // Default regional color
  }

  const getStrokeColor = (region: BodyRegion) => {
    if (selectedAreas.includes(region.id)) {
      return '#991b1b' // Dark red stroke
    }
    if (hoveredArea === region.id) {
      return '#1d4ed8' // Dark blue stroke
    }
    return '#374151' // Default dark stroke
  }

  return (
    <div className={`flex flex-col items-center ${className}`}>
      {/* Medical Header */}
      <div className="mb-6 text-center">
        <div className="inline-flex items-center px-4 py-2 bg-blue-50 border border-blue-200 rounded-full mb-3">
          <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
          <span className="text-sm font-medium text-blue-800">
            {locale === 'es' ? 'Evaluación Médica Interactiva' : 'Interactive Medical Assessment'}
          </span>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          {locale === 'es' ? 'Diagrama Anatómico Digital' : 'Digital Anatomical Diagram'}
        </h3>
        <p className="text-sm text-gray-600 max-w-md mx-auto">
          {locale === 'es' 
            ? 'Seleccione las regiones anatómicas donde experimenta dolor o molestias. Utilice terminología médica precisa.'
            : 'Select anatomical regions where you experience pain or discomfort. Uses precise medical terminology.'
          }
        </p>
      </div>

      {/* Professional Body Diagram */}
      <div className="relative bg-gradient-to-br from-slate-50 to-blue-50 rounded-3xl shadow-2xl border border-gray-200 p-8 mb-6">
        <div className="absolute top-4 right-4">
          <button
            onClick={() => setShowMedicalTerms(!showMedicalTerms)}
            className="text-xs px-3 py-1 bg-white/80 backdrop-blur-sm rounded-full border border-gray-200 hover:bg-white transition-colors"
          >
            {showMedicalTerms 
              ? (locale === 'es' ? 'Nombres Comunes' : 'Common Names')
              : (locale === 'es' ? 'Términos Médicos' : 'Medical Terms')
            }
          </button>
        </div>

        <svg
          viewBox="0 0 400 450"
          className="w-full max-w-lg h-auto"
          style={{ aspectRatio: '400/450' }}
        >
          {/* Medical-grade definitions */}
          <defs>
            <filter id="medicalShadow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="1" dy="2" stdDeviation="2" floodOpacity="0.15" floodColor="#1f2937"/>
            </filter>
            <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f8fafc" stopOpacity="0.9"/>
              <stop offset="50%" stopColor="#f1f5f9" stopOpacity="0.95"/>
              <stop offset="100%" stopColor="#e2e8f0" stopOpacity="1"/>
            </linearGradient>
            <pattern id="medicalGrid" patternUnits="userSpaceOnUse" width="20" height="20">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="0.5" opacity="0.3"/>
            </pattern>
          </defs>

          {/* Background with medical grid */}
          <rect width="400" height="450" fill="url(#medicalGrid)" opacity="0.2"/>
          
          {/* Professional anatomical silhouette */}
          <path
            d="M200,25 C190,20 185,25 180,35 L175,50 C170,55 165,60 160,70 L155,85 L150,100 L155,120 L160,140 L165,160 L160,180 L160,250 L155,270 L160,290 L165,320 L160,340 L155,365 L165,375 L180,385 L200,390 L220,385 L235,375 L245,365 L240,340 L245,320 L250,290 L245,270 L250,250 L250,180 L245,160 L250,140 L255,120 L250,100 L245,85 L240,70 C235,60 230,55 225,50 L220,35 C215,25 210,20 200,25 Z"
            fill="url(#bodyGradient)"
            stroke="#64748b"
            strokeWidth="1.5"
            filter="url(#medicalShadow)"
            opacity="0.8"
          />

          {/* Interactive medical regions */}
          {bodyRegions.map((region) => (
            <g key={region.id}>
              <motion.path
                d={region.pathData}
                fill={getAreaColor(region)}
                stroke={getStrokeColor(region)}
                strokeWidth="2.5"
                className="cursor-pointer transition-all duration-300"
                onMouseEnter={() => setHoveredArea(region.id)}
                onMouseLeave={() => setHoveredArea(null)}
                onClick={() => handleAreaClick(region.id)}
                whileHover={{ 
                  scale: 1.05,
                  filter: "brightness(1.1)"
                }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.85 }}
                transition={{ duration: 0.2 }}
                filter="url(#medicalShadow)"
              />
              
              {/* Medical labels for selected or hovered areas */}
              <AnimatePresence>
                {(selectedAreas.includes(region.id) || hoveredArea === region.id) && (
                  <motion.g
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.2 }}
                  >
                    {/* Professional tooltip */}
                    <rect
                      x={region.position.x - 50}
                      y={region.position.y - 35}
                      width="100"
                      height="30"
                      fill="rgba(0, 0, 0, 0.9)"
                      rx="8"
                      filter="url(#medicalShadow)"
                    />
                    <text
                      x={region.position.x}
                      y={region.position.y - 23}
                      textAnchor="middle"
                      fontSize="9"
                      fill="white"
                      className="font-semibold"
                    >
                      {showMedicalTerms 
                        ? region.medicalTerms[locale as 'en' | 'es']
                        : region.name[locale as 'en' | 'es']
                      }
                    </text>
                    <text
                      x={region.position.x}
                      y={region.position.y - 12}
                      textAnchor="middle"
                      fontSize="7"
                      fill="#94a3b8"
                    >
                      {selectedAreas.includes(region.id) 
                        ? (locale === 'es' ? 'Seleccionado' : 'Selected')
                        : (locale === 'es' ? 'Clic para seleccionar' : 'Click to select')
                      }
                    </text>
                    
                    {/* Medical indicator dot */}
                    <circle
                      cx={region.position.x}
                      cy={region.position.y}
                      r="4"
                      fill="white"
                      stroke={getStrokeColor(region)}
                      strokeWidth="2"
                    />
                  </motion.g>
                )}
              </AnimatePresence>
            </g>
          ))}
          
          {/* Medical reference lines */}
          <g opacity="0.3">
            <line x1="200" y1="0" x2="200" y2="450" stroke="#64748b" strokeWidth="0.5" strokeDasharray="2,2"/>
            <line x1="0" y1="225" x2="400" y2="225" stroke="#64748b" strokeWidth="0.5" strokeDasharray="2,2"/>
          </g>
        </svg>
      </div>

      {/* Medical Legend */}
      <div className="flex justify-center items-center space-x-6 text-xs mb-4">
        <div className="flex items-center">
          <div className="w-3 h-3 bg-gray-300 rounded-full mr-2 shadow-sm"></div>
          <span className="text-gray-600 font-medium">
            {locale === 'es' ? 'Sin dolor' : 'No pain'}
          </span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 bg-blue-500 rounded-full mr-2 shadow-sm"></div>
          <span className="text-gray-600 font-medium">
            {locale === 'es' ? 'Examinar' : 'Examine'}
          </span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 bg-red-600 rounded-full mr-2 shadow-sm"></div>
          <span className="text-gray-600 font-medium">
            {locale === 'es' ? 'Área de dolor' : 'Pain area'}
          </span>
        </div>
      </div>

      {/* Selected areas summary with medical precision */}
      {selectedAreas.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-lg p-4 bg-white border border-gray-200 rounded-xl shadow-lg"
        >
          <div className="flex items-center justify-between mb-3">
            <h5 className="font-semibold text-gray-900 flex items-center">
              <div className="w-2 h-2 bg-red-500 rounded-full mr-2"></div>
              {locale === 'es' ? 'Regiones Seleccionadas' : 'Selected Regions'}
              <span className="ml-2 px-2 py-0.5 bg-red-100 text-red-800 text-xs rounded-full">
                {selectedAreas.length}
              </span>
            </h5>
            <button
              onClick={() => onAreaSelect([])}
              className="text-xs text-gray-500 hover:text-gray-700"
            >
              {locale === 'es' ? 'Limpiar todo' : 'Clear all'}
            </button>
          </div>
          
          <div className="grid grid-cols-1 gap-2 max-h-32 overflow-y-auto">
            {selectedAreas.map(areaId => {
              const region = bodyRegions.find(r => r.id === areaId)
              return region ? (
                <div
                  key={areaId}
                  className="flex items-center justify-between p-2 bg-gray-50 rounded-lg border"
                >
                  <div className="flex items-center">
                    <div 
                      className="w-3 h-3 rounded-full mr-3"
                      style={{ backgroundColor: region.color }}
                    ></div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {region.name[locale as 'en' | 'es']}
                      </div>
                      <div className="text-xs text-gray-500">
                        {region.medicalTerms[locale as 'en' | 'es']}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleAreaClick(areaId)}
                    className="text-red-500 hover:text-red-700 p-1"
                  >
                    ×
                  </button>
                </div>
              ) : null
            })}
          </div>
        </motion.div>
      )}

      {/* Medical disclaimer */}
      <div className="mt-4 text-center text-xs text-gray-500 max-w-md">
        <div className="flex items-center justify-center mb-1">
          <div className="w-1 h-1 bg-gray-400 rounded-full mr-1"></div>
          {locale === 'es' ? 'Diagrama con precisión médica' : 'Medical-grade accuracy diagram'}
        </div>
        <p>
          {locale === 'es' 
            ? 'Este diagrama utiliza terminología anatómica estándar y referencias médicas precisas para la evaluación profesional.'
            : 'This diagram uses standard anatomical terminology and precise medical references for professional assessment.'
          }
        </p>
      </div>
    </div>
  )
}