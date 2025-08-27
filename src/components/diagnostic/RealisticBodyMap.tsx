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
  medicalTerms: { en: string; es: string }
}

const bodyRegions: BodyRegion[] = [
  {
    id: 'head_neck',
    name: { en: 'Head & Neck', es: 'Cabeza y Cuello' },
    pathData: 'M250,50 C265,45 275,50 275,70 C275,85 270,95 260,100 C255,102 245,102 240,100 C230,95 225,85 225,70 C225,50 235,45 250,50 Z',
    position: { x: 250, y: 75 },
    medicalTerms: { en: 'Cervical Region', es: 'Región Cervical' }
  },
  {
    id: 'shoulder_left',
    name: { en: 'Left Shoulder', es: 'Hombro Izquierdo' },
    pathData: 'M190,110 C175,105 165,115 170,130 C175,140 185,145 200,140 C210,135 215,125 210,115 C205,110 195,108 190,110 Z',
    position: { x: 190, y: 125 },
    medicalTerms: { en: 'Glenohumeral Joint', es: 'Articulación Glenohumeral' }
  },
  {
    id: 'shoulder_right',
    name: { en: 'Right Shoulder', es: 'Hombro Derecho' },
    pathData: 'M310,110 C325,105 335,115 330,130 C325,140 315,145 300,140 C290,135 285,125 290,115 C295,110 305,108 310,110 Z',
    position: { x: 310, y: 125 },
    medicalTerms: { en: 'Glenohumeral Joint', es: 'Articulación Glenohumeral' }
  },
  {
    id: 'chest',
    name: { en: 'Chest', es: 'Pecho' },
    pathData: 'M220,105 L280,105 C285,110 285,115 280,120 L280,180 C280,185 275,190 270,190 L230,190 C225,190 220,185 220,180 L220,120 C220,115 220,110 225,105 Z',
    position: { x: 250, y: 147 },
    medicalTerms: { en: 'Thoracic Region', es: 'Región Torácica' }
  },
  {
    id: 'arm_left',
    name: { en: 'Left Arm', es: 'Brazo Izquierdo' },
    pathData: 'M185,140 C175,140 170,145 170,155 L175,220 C175,225 180,230 185,230 C190,230 195,225 195,220 L190,155 C190,145 185,140 185,140 Z',
    position: { x: 185, y: 185 },
    medicalTerms: { en: 'Humerus', es: 'Húmero' }
  },
  {
    id: 'arm_right',
    name: { en: 'Right Arm', es: 'Brazo Derecho' },
    pathData: 'M315,140 C325,140 330,145 330,155 L325,220 C325,225 320,230 315,230 C310,230 305,225 305,220 L310,155 C310,145 315,140 315,140 Z',
    position: { x: 315, y: 185 },
    medicalTerms: { en: 'Humerus', es: 'Húmero' }
  },
  {
    id: 'elbow_left',
    name: { en: 'Left Elbow', es: 'Codo Izquierdo' },
    pathData: 'M175,225 C165,220 160,230 165,240 C170,245 180,245 185,240 C190,235 190,225 185,220 C180,220 175,225 175,225 Z',
    position: { x: 175, y: 230 },
    medicalTerms: { en: 'Elbow Joint', es: 'Articulación del Codo' }
  },
  {
    id: 'elbow_right',
    name: { en: 'Right Elbow', es: 'Codo Derecho' },
    pathData: 'M325,225 C335,220 340,230 335,240 C330,245 320,245 315,240 C310,235 310,225 315,220 C320,220 325,225 325,225 Z',
    position: { x: 325, y: 230 },
    medicalTerms: { en: 'Elbow Joint', es: 'Articulación del Codo' }
  },
  {
    id: 'forearm_left',
    name: { en: 'Left Forearm', es: 'Antebrazo Izquierdo' },
    pathData: 'M175,240 C170,240 165,245 165,255 L170,310 C170,315 175,320 180,320 C185,320 190,315 190,310 L185,255 C185,245 180,240 175,240 Z',
    position: { x: 177, y: 280 },
    medicalTerms: { en: 'Radius & Ulna', es: 'Radio y Cúbito' }
  },
  {
    id: 'forearm_right',
    name: { en: 'Right Forearm', es: 'Antebrazo Derecho' },
    pathData: 'M325,240 C330,240 335,245 335,255 L330,310 C330,315 325,320 320,320 C315,320 310,315 310,310 L315,255 C315,245 320,240 325,240 Z',
    position: { x: 323, y: 280 },
    medicalTerms: { en: 'Radius & Ulna', es: 'Radio y Cúbito' }
  },
  {
    id: 'wrist_left',
    name: { en: 'Left Wrist', es: 'Muñeca Izquierda' },
    pathData: 'M170,315 C160,310 155,320 160,330 C165,335 175,335 180,330 C185,325 185,315 180,310 C175,310 170,315 170,315 Z',
    position: { x: 170, y: 322 },
    medicalTerms: { en: 'Wrist Joint', es: 'Articulación de la Muñeca' }
  },
  {
    id: 'wrist_right',
    name: { en: 'Right Wrist', es: 'Muñeca Derecha' },
    pathData: 'M330,315 C340,310 345,320 340,330 C335,335 325,335 320,330 C315,325 315,315 320,310 C325,310 330,315 330,315 Z',
    position: { x: 330, y: 322 },
    medicalTerms: { en: 'Wrist Joint', es: 'Articulación de la Muñeca' }
  },
  {
    id: 'hand_left',
    name: { en: 'Left Hand', es: 'Mano Izquierda' },
    pathData: 'M155,335 C145,330 140,340 145,350 C150,360 160,360 170,355 L180,350 C185,345 185,335 180,330 C175,330 165,332 155,335 Z',
    position: { x: 162, y: 342 },
    medicalTerms: { en: 'Hand', es: 'Mano' }
  },
  {
    id: 'hand_right',
    name: { en: 'Right Hand', es: 'Mano Derecha' },
    pathData: 'M345,335 C355,330 360,340 355,350 C350,360 340,360 330,355 L320,350 C315,345 315,335 320,330 C325,330 335,332 345,335 Z',
    position: { x: 338, y: 342 },
    medicalTerms: { en: 'Hand', es: 'Mano' }
  },
  {
    id: 'upper_back',
    name: { en: 'Upper Back', es: 'Espalda Alta' },
    pathData: 'M230,120 L270,120 L275,170 L225,170 Z',
    position: { x: 250, y: 145 },
    medicalTerms: { en: 'Thoracic Spine', es: 'Columna Torácica' }
  },
  {
    id: 'lower_back',
    name: { en: 'Lower Back', es: 'Espalda Baja' },
    pathData: 'M235,190 L265,190 L270,240 L230,240 Z',
    position: { x: 250, y: 215 },
    medicalTerms: { en: 'Lumbar Spine', es: 'Columna Lumbar' }
  },
  {
    id: 'hip_left',
    name: { en: 'Left Hip', es: 'Cadera Izquierda' },
    pathData: 'M220,240 C210,235 205,245 210,255 C215,265 225,270 235,265 C245,260 245,250 240,240 C235,235 225,237 220,240 Z',
    position: { x: 225, y: 250 },
    medicalTerms: { en: 'Hip Joint', es: 'Articulación de la Cadera' }
  },
  {
    id: 'hip_right',
    name: { en: 'Right Hip', es: 'Cadera Derecha' },
    pathData: 'M280,240 C290,235 295,245 290,255 C285,265 275,270 265,265 C255,260 255,250 260,240 C265,235 275,237 280,240 Z',
    position: { x: 275, y: 250 },
    medicalTerms: { en: 'Hip Joint', es: 'Articulación de la Cadera' }
  },
  {
    id: 'thigh_left',
    name: { en: 'Left Thigh', es: 'Muslo Izquierdo' },
    pathData: 'M225,270 C215,270 210,275 215,285 L220,350 C220,355 225,360 230,360 C235,360 240,355 240,350 L235,285 C235,275 230,270 225,270 Z',
    position: { x: 227, y: 315 },
    medicalTerms: { en: 'Femur', es: 'Fémur' }
  },
  {
    id: 'thigh_right',
    name: { en: 'Right Thigh', es: 'Muslo Derecho' },
    pathData: 'M275,270 C285,270 290,275 285,285 L280,350 C280,355 275,360 270,360 C265,360 260,355 260,350 L265,285 C265,275 270,270 275,270 Z',
    position: { x: 273, y: 315 },
    medicalTerms: { en: 'Femur', es: 'Fémur' }
  },
  {
    id: 'knee_left',
    name: { en: 'Left Knee', es: 'Rodilla Izquierda' },
    pathData: 'M220,355 C210,350 205,360 210,370 C215,380 225,385 235,380 C245,375 245,365 240,355 C235,350 225,352 220,355 Z',
    position: { x: 225, y: 365 },
    medicalTerms: { en: 'Knee Joint', es: 'Articulación de la Rodilla' }
  },
  {
    id: 'knee_right',
    name: { en: 'Right Knee', es: 'Rodilla Derecha' },
    pathData: 'M280,355 C290,350 295,360 290,370 C285,380 275,385 265,380 C255,375 255,365 260,355 C265,350 275,352 280,355 Z',
    position: { x: 275, y: 365 },
    medicalTerms: { en: 'Knee Joint', es: 'Articulación de la Rodilla' }
  },
  {
    id: 'shin_left',
    name: { en: 'Left Shin', es: 'Espinilla Izquierda' },
    pathData: 'M225,385 C215,385 210,390 215,400 L220,460 C220,465 225,470 230,470 C235,470 240,465 240,460 L235,400 C235,390 230,385 225,385 Z',
    position: { x: 227, y: 427 },
    medicalTerms: { en: 'Tibia & Fibula', es: 'Tibia y Peroné' }
  },
  {
    id: 'shin_right',
    name: { en: 'Right Shin', es: 'Espinilla Derecha' },
    pathData: 'M275,385 C285,385 290,390 285,400 L280,460 C280,465 275,470 270,470 C265,470 260,465 260,460 L265,400 C265,390 270,385 275,385 Z',
    position: { x: 273, y: 427 },
    medicalTerms: { en: 'Tibia & Fibula', es: 'Tibia y Peroné' }
  },
  {
    id: 'ankle_left',
    name: { en: 'Left Ankle', es: 'Tobillo Izquierdo' },
    pathData: 'M220,465 C210,460 205,470 210,480 C215,490 225,495 235,490 C245,485 245,475 240,465 C235,460 225,462 220,465 Z',
    position: { x: 225, y: 477 },
    medicalTerms: { en: 'Ankle Joint', es: 'Articulación del Tobillo' }
  },
  {
    id: 'ankle_right',
    name: { en: 'Right Ankle', es: 'Tobillo Derecho' },
    pathData: 'M280,465 C290,460 295,470 290,480 C285,490 275,495 265,490 C255,485 255,475 260,465 C265,460 275,462 280,465 Z',
    position: { x: 275, y: 477 },
    medicalTerms: { en: 'Ankle Joint', es: 'Articulación del Tobillo' }
  },
  {
    id: 'foot_left',
    name: { en: 'Left Foot', es: 'Pie Izquierdo' },
    pathData: 'M200,495 C185,490 180,500 185,510 C190,520 200,525 215,520 L235,515 C245,510 245,495 240,490 C235,488 220,492 200,495 Z',
    position: { x: 212, y: 505 },
    medicalTerms: { en: 'Foot', es: 'Pie' }
  },
  {
    id: 'foot_right',
    name: { en: 'Right Foot', es: 'Pie Derecho' },
    pathData: 'M300,495 C315,490 320,500 315,510 C310,520 300,525 285,520 L265,515 C255,510 255,495 260,490 C265,488 280,492 300,495 Z',
    position: { x: 288, y: 505 },
    medicalTerms: { en: 'Foot', es: 'Pie' }
  }
]

export default function RealisticBodyMap({ 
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

  const getAreaColor = (regionId: string) => {
    if (selectedAreas.includes(regionId)) {
      return '#dc2626' // Red for selected areas
    }
    if (hoveredArea === regionId) {
      return '#2563eb' // Blue for hover
    }
    return '#94a3b8' // Default gray
  }

  const getStrokeColor = (regionId: string) => {
    if (selectedAreas.includes(regionId)) {
      return '#991b1b' // Dark red stroke
    }
    if (hoveredArea === regionId) {
      return '#1d4ed8' // Dark blue stroke
    }
    return '#475569' // Default dark stroke
  }

  return (
    <div className={`flex flex-col items-center ${className}`}>
      {/* Header */}
      <div className="mb-6 text-center">
        <div className="inline-flex items-center px-4 py-2 bg-blue-50 border border-blue-200 rounded-full mb-3">
          <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
          <span className="text-sm font-medium text-blue-800">
            {locale === 'es' ? 'Evaluación Médica Interactiva' : 'Interactive Medical Assessment'}
          </span>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          {locale === 'es' ? 'Seleccione Áreas con Dolor' : 'Select Areas with Pain'}
        </h3>
        <p className="text-sm text-gray-600 max-w-md mx-auto">
          {locale === 'es' 
            ? 'Haga clic en las partes del cuerpo donde siente dolor o molestias'
            : 'Click on the body parts where you feel pain or discomfort'
          }
        </p>
      </div>

      {/* Professional Body Diagram */}
      <div className="relative bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl shadow-lg border border-gray-200 p-6 mb-6">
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
          viewBox="0 0 500 530"
          className="w-full max-w-md h-auto"
          style={{ aspectRatio: '500/530' }}
        >
          {/* Definitions */}
          <defs>
            <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="1" dy="2" stdDeviation="1.5" floodOpacity="0.2" floodColor="#1f2937"/>
            </filter>
            <linearGradient id="skinGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fdf2f8" />
              <stop offset="50%" stopColor="#fce7f3" />
              <stop offset="100%" stopColor="#fbcfe8" />
            </linearGradient>
          </defs>
          
          {/* More Human-like Silhouette */}
          <g opacity="0.4">
            {/* Head with more natural shape */}
            <ellipse cx="250" cy="65" rx="22" ry="28" fill="#fdf2f8" stroke="#e5e7eb" strokeWidth="1"/>
            
            {/* Neck */}
            <rect x="242" y="88" width="16" height="20" rx="8" fill="#fdf2f8" stroke="#e5e7eb" strokeWidth="1"/>
            
            {/* Torso with natural curves */}
            <path d="M220,108 Q210,120 205,140 L200,180 Q198,200 202,220 L210,250 Q215,270 220,290 L225,320 Q230,340 235,350 L240,360 Q245,370 250,370 Q255,370 260,360 L265,350 Q270,340 275,320 L280,290 Q285,270 290,250 L298,220 Q302,200 300,180 L295,140 Q290,120 280,108 Q270,100 250,100 Q230,100 220,108 Z" 
                  fill="#fdf2f8" stroke="#e5e7eb" strokeWidth="1"/>
            
            {/* Arms with natural curves */}
            <path d="M205,130 Q190,135 180,150 L170,180 Q165,200 168,220 L175,250 Q180,270 185,290 L190,315 Q195,325 200,330" 
                  fill="none" stroke="#e5e7eb" strokeWidth="12" strokeLinecap="round"/>
            <path d="M295,130 Q310,135 320,150 L330,180 Q335,200 332,220 L325,250 Q320,270 315,290 L310,315 Q305,325 300,330" 
                  fill="none" stroke="#e5e7eb" strokeWidth="12" strokeLinecap="round"/>
            
            {/* Legs with natural curves */}
            <path d="M235,360 Q230,380 228,400 L225,430 Q222,450 225,470 L230,495 Q235,510 240,520" 
                  fill="none" stroke="#e5e7eb" strokeWidth="14" strokeLinecap="round"/>
            <path d="M265,360 Q270,380 272,400 L275,430 Q278,450 275,470 L270,495 Q265,510 260,520" 
                  fill="none" stroke="#e5e7eb" strokeWidth="14" strokeLinecap="round"/>
          </g>

          {/* Interactive body regions */}
          {bodyRegions.map((region) => (
            <g key={region.id}>
              <motion.path
                d={region.pathData}
                fill={getAreaColor(region.id)}
                stroke={getStrokeColor(region.id)}
                strokeWidth="2"
                className="cursor-pointer transition-all duration-200"
                onMouseEnter={() => setHoveredArea(region.id)}
                onMouseLeave={() => setHoveredArea(null)}
                onClick={() => handleAreaClick(region.id)}
                whileHover={{ 
                  scale: 1.05,
                  opacity: 0.8
                }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0.6 }}
                animate={{ opacity: 0.7 }}
                transition={{ duration: 0.2 }}
                filter="url(#shadow)"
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
                    <rect
                      x={region.position.x - 60}
                      y={region.position.y - 40}
                      width="120"
                      height="35"
                      fill="rgba(0, 0, 0, 0.9)"
                      rx="8"
                      filter="url(#shadow)"
                    />
                    <text
                      x={region.position.x}
                      y={region.position.y - 22}
                      textAnchor="middle"
                      fontSize="13"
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
                      y={region.position.y - 10}
                      textAnchor="middle"
                      fontSize="11"
                      fill="#cbd5e1"
                      className="font-medium"
                    >
                      {selectedAreas.includes(region.id) 
                        ? (locale === 'es' ? '✓ Seleccionado' : '✓ Selected')
                        : (locale === 'es' ? 'Clic para seleccionar' : 'Click to select')
                      }
                    </text>
                    
                    {/* Indicator dot */}
                    <circle
                      cx={region.position.x}
                      cy={region.position.y}
                      r="3"
                      fill="white"
                      stroke={getStrokeColor(region.id)}
                      strokeWidth="2"
                    />
                  </motion.g>
                )}
              </AnimatePresence>
            </g>
          ))}
        </svg>
      </div>

      {/* Legend */}
      <div className="flex justify-center items-center space-x-6 text-xs mb-4">
        <div className="flex items-center">
          <div className="w-3 h-3 bg-gray-400 rounded-full mr-2"></div>
          <span className="text-gray-600">
            {locale === 'es' ? 'Sin dolor' : 'No pain'}
          </span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
          <span className="text-gray-600">
            {locale === 'es' ? 'Examinar' : 'Examine'}
          </span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 bg-red-600 rounded-full mr-2"></div>
          <span className="text-gray-600">
            {locale === 'es' ? 'Área de dolor' : 'Pain area'}
          </span>
        </div>
      </div>

      {/* Selected areas summary */}
      {selectedAreas.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-lg p-4 bg-white border border-gray-200 rounded-xl shadow-sm"
        >
          <div className="flex items-center justify-between mb-3">
            <h5 className="font-semibold text-gray-900 flex items-center">
              <div className="w-2 h-2 bg-red-500 rounded-full mr-2"></div>
              {locale === 'es' ? 'Áreas Seleccionadas' : 'Selected Areas'}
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
          
          <div className="flex flex-wrap gap-2">
            {selectedAreas.map(areaId => {
              const region = bodyRegions.find(r => r.id === areaId)
              return region ? (
                <span
                  key={areaId}
                  className="inline-flex items-center px-3 py-1 bg-gray-100 text-gray-800 text-sm rounded-full"
                >
                  {region.name[locale as 'en' | 'es']}
                  <button
                    onClick={() => handleAreaClick(areaId)}
                    className="ml-2 text-gray-500 hover:text-gray-700"
                  >
                    ×
                  </button>
                </span>
              ) : null
            })}
          </div>
        </motion.div>
      )}
    </div>
  )
}