'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

interface BodyMapProps {
  selectedAreas: string[]
  onAreaSelect: (areas: string[]) => void
  locale: string
  className?: string
}

interface BodyPart {
  id: string
  label: { en: string; es: string }
  pathData: string
  position: { x: number; y: number }
}

const bodyParts: BodyPart[] = [
  {
    id: 'head',
    label: { en: 'Head/Neck', es: 'Cabeza/Cuello' },
    pathData: 'M150,20 C150,10 140,5 130,5 C120,5 110,10 110,20 C110,30 120,35 130,35 C140,35 150,30 150,20 Z',
    position: { x: 130, y: 20 }
  },
  {
    id: 'shoulder_left',
    label: { en: 'Left Shoulder', es: 'Hombro Izquierdo' },
    pathData: 'M95,55 C85,50 75,55 70,65 C75,75 85,80 95,75 C105,70 105,60 95,55 Z',
    position: { x: 85, y: 65 }
  },
  {
    id: 'shoulder_right',
    label: { en: 'Right Shoulder', es: 'Hombro Derecho' },
    pathData: 'M165,55 C175,50 185,55 190,65 C185,75 175,80 165,75 C155,70 155,60 165,55 Z',
    position: { x: 175, y: 65 }
  },
  {
    id: 'arm_left',
    label: { en: 'Left Arm', es: 'Brazo Izquierdo' },
    pathData: 'M80,75 C75,75 70,80 70,90 L70,140 C70,145 75,150 80,150 C85,150 90,145 90,140 L90,90 C90,80 85,75 80,75 Z',
    position: { x: 80, y: 110 }
  },
  {
    id: 'arm_right',
    label: { en: 'Right Arm', es: 'Brazo Derecho' },
    pathData: 'M180,75 C185,75 190,80 190,90 L190,140 C190,145 185,150 180,150 C175,150 170,145 170,140 L170,90 C170,80 175,75 180,75 Z',
    position: { x: 180, y: 110 }
  },
  {
    id: 'elbow_left',
    label: { en: 'Left Elbow', es: 'Codo Izquierdo' },
    pathData: 'M75,140 C70,135 65,140 65,150 C65,160 70,165 75,160 C80,155 80,145 75,140 Z',
    position: { x: 72, y: 150 }
  },
  {
    id: 'elbow_right',
    label: { en: 'Right Elbow', es: 'Codo Derecho' },
    pathData: 'M185,140 C190,135 195,140 195,150 C195,160 190,165 185,160 C180,155 180,145 185,140 Z',
    position: { x: 188, y: 150 }
  },
  {
    id: 'wrist_left',
    label: { en: 'Left Wrist', es: 'Muñeca Izquierda' },
    pathData: 'M75,180 C70,175 65,180 65,190 C65,200 70,205 75,200 C80,195 80,185 75,180 Z',
    position: { x: 72, y: 190 }
  },
  {
    id: 'wrist_right',
    label: { en: 'Right Wrist', es: 'Muñeca Derecha' },
    pathData: 'M185,180 C190,175 195,180 195,190 C195,200 190,205 185,200 C180,195 180,185 185,180 Z',
    position: { x: 188, y: 190 }
  },
  {
    id: 'chest',
    label: { en: 'Chest', es: 'Pecho' },
    pathData: 'M110,50 C105,45 105,40 110,35 L150,35 C155,40 155,45 150,50 L150,90 C150,95 145,100 140,100 L120,100 C115,100 110,95 110,90 Z',
    position: { x: 130, y: 70 }
  },
  {
    id: 'back_upper',
    label: { en: 'Upper Back', es: 'Espalda Alta' },
    pathData: 'M110,50 L150,50 L150,90 L110,90 Z',
    position: { x: 130, y: 70 }
  },
  {
    id: 'back_lower',
    label: { en: 'Lower Back', es: 'Espalda Baja' },
    pathData: 'M115,100 L145,100 L145,140 L115,140 Z',
    position: { x: 130, y: 120 }
  },
  {
    id: 'hip_left',
    label: { en: 'Left Hip', es: 'Cadera Izquierda' },
    pathData: 'M115,140 C110,135 105,140 105,150 C105,160 110,165 115,160 C125,155 125,145 115,140 Z',
    position: { x: 112, y: 150 }
  },
  {
    id: 'hip_right',
    label: { en: 'Right Hip', es: 'Cadera Derecha' },
    pathData: 'M145,140 C150,135 155,140 155,150 C155,160 150,165 145,160 C135,155 135,145 145,140 Z',
    position: { x: 148, y: 150 }
  },
  {
    id: 'thigh_left',
    label: { en: 'Left Thigh', es: 'Muslo Izquierdo' },
    pathData: 'M110,160 C105,160 100,165 100,175 L100,220 C100,225 105,230 110,230 C115,230 120,225 120,220 L120,175 C120,165 115,160 110,160 Z',
    position: { x: 110, y: 195 }
  },
  {
    id: 'thigh_right',
    label: { en: 'Right Thigh', es: 'Muslo Derecho' },
    pathData: 'M150,160 C155,160 160,165 160,175 L160,220 C160,225 155,230 150,230 C145,230 140,225 140,220 L140,175 C140,165 145,160 150,160 Z',
    position: { x: 150, y: 195 }
  },
  {
    id: 'knee_left',
    label: { en: 'Left Knee', es: 'Rodilla Izquierda' },
    pathData: 'M105,230 C100,225 95,230 95,240 C95,250 100,255 105,250 C115,245 115,235 105,230 Z',
    position: { x: 105, y: 240 }
  },
  {
    id: 'knee_right',
    label: { en: 'Right Knee', es: 'Rodilla Derecha' },
    pathData: 'M155,230 C160,225 165,230 165,240 C165,250 160,255 155,250 C145,245 145,235 155,230 Z',
    position: { x: 155, y: 240 }
  },
  {
    id: 'shin_left',
    label: { en: 'Left Shin', es: 'Espinilla Izquierda' },
    pathData: 'M105,250 C100,250 95,255 95,265 L95,310 C95,315 100,320 105,320 C110,320 115,315 115,310 L115,265 C115,255 110,250 105,250 Z',
    position: { x: 105, y: 285 }
  },
  {
    id: 'shin_right',
    label: { en: 'Right Shin', es: 'Espinilla Derecha' },
    pathData: 'M155,250 C160,250 165,255 165,265 L165,310 C165,315 160,320 155,320 C150,320 145,315 145,310 L145,265 C145,255 150,250 155,250 Z',
    position: { x: 155, y: 285 }
  },
  {
    id: 'ankle_left',
    label: { en: 'Left Ankle', es: 'Tobillo Izquierdo' },
    pathData: 'M100,320 C95,315 90,320 90,330 C90,340 95,345 100,340 C110,335 110,325 100,320 Z',
    position: { x: 100, y: 330 }
  },
  {
    id: 'ankle_right',
    label: { en: 'Right Ankle', es: 'Tobillo Derecho' },
    pathData: 'M160,320 C165,315 170,320 170,330 C170,340 165,345 160,340 C150,335 150,325 160,320 Z',
    position: { x: 160, y: 330 }
  },
  {
    id: 'foot_left',
    label: { en: 'Left Foot', es: 'Pie Izquierdo' },
    pathData: 'M85,340 C80,335 75,340 75,350 C75,360 80,365 85,360 L105,360 C110,365 115,360 115,350 C115,345 110,340 105,340 Z',
    position: { x: 95, y: 350 }
  },
  {
    id: 'foot_right',
    label: { en: 'Right Foot', es: 'Pie Derecho' },
    pathData: 'M175,340 C180,335 185,340 185,350 C185,360 180,365 175,360 L155,360 C150,365 145,360 145,350 C145,345 150,340 155,340 Z',
    position: { x: 165, y: 350 }
  }
]

export default function ProfessionalBodyMap({ 
  selectedAreas, 
  onAreaSelect, 
  locale, 
  className = '' 
}: BodyMapProps) {
  const [hoveredArea, setHoveredArea] = useState<string | null>(null)

  const handleAreaClick = (areaId: string) => {
    const newSelection = selectedAreas.includes(areaId)
      ? selectedAreas.filter(id => id !== areaId)
      : [...selectedAreas, areaId]
    onAreaSelect(newSelection)
  }

  const getBodyPartColor = (partId: string) => {
    if (selectedAreas.includes(partId)) {
      return '#ef4444' // Red for selected
    }
    if (hoveredArea === partId) {
      return '#3b82f6' // Blue for hover
    }
    return '#e5e7eb' // Gray for default
  }

  const getStrokeColor = (partId: string) => {
    if (selectedAreas.includes(partId)) {
      return '#dc2626' // Darker red for selected
    }
    if (hoveredArea === partId) {
      return '#1d4ed8' // Darker blue for hover
    }
    return '#9ca3af' // Gray for default
  }

  return (
    <div className={`flex flex-col items-center ${className}`}>
      {/* Body Diagram */}
      <div className="relative bg-white rounded-2xl shadow-lg border-2 border-gray-200 p-6 mb-4">
        <svg
          viewBox="0 0 260 380"
          className="w-full max-w-sm h-auto"
          style={{ aspectRatio: '260/380' }}
        >
          {/* Body outline - more anatomically accurate */}
          <defs>
            <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="2" dy="2" stdDeviation="3" floodOpacity="0.1"/>
            </filter>
            <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#f1f5f9" />
            </linearGradient>
          </defs>
          
          {/* Main body silhouette */}
          <path
            d="M130,25 C125,20 120,25 120,35 L115,50 C110,55 100,60 95,70 L90,85 L85,100 L90,120 L95,140 L100,160 L95,180 L95,250 L90,270 L95,290 L100,320 L90,340 L85,355 L95,365 L115,365 L115,355 L125,345 L130,330 L130,320 L135,310 L140,280 L145,250 L150,220 L155,190 L160,160 L165,140 L170,120 L175,100 L170,85 L165,70 C160,60 150,55 145,50 L140,35 C140,25 135,20 130,25 Z"
            fill="url(#bodyGradient)"
            stroke="#cbd5e1"
            strokeWidth="1"
            filter="url(#shadow)"
          />

          {/* Interactive body parts */}
          {bodyParts.map((part) => (
            <g key={part.id}>
              <motion.path
                d={part.pathData}
                fill={getBodyPartColor(part.id)}
                stroke={getStrokeColor(part.id)}
                strokeWidth="2"
                className="cursor-pointer transition-colors duration-200"
                onMouseEnter={() => setHoveredArea(part.id)}
                onMouseLeave={() => setHoveredArea(null)}
                onClick={() => handleAreaClick(part.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
              />
              
              {/* Labels for selected or hovered areas */}
              {(selectedAreas.includes(part.id) || hoveredArea === part.id) && (
                <motion.g
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                >
                  <rect
                    x={part.position.x - 25}
                    y={part.position.y - 15}
                    width="50"
                    height="12"
                    fill="rgba(0, 0, 0, 0.8)"
                    rx="6"
                  />
                  <text
                    x={part.position.x}
                    y={part.position.y - 7}
                    textAnchor="middle"
                    fontSize="8"
                    fill="white"
                    className="font-medium"
                  >
                    {part.label[locale as 'en' | 'es']}
                  </text>
                </motion.g>
              )}
            </g>
          ))}
        </svg>
      </div>

      {/* Instructions */}
      <div className="text-center max-w-md">
        <h4 className="font-semibold text-gray-900 mb-2">
          {locale === 'es' ? 'Seleccione las áreas con dolor' : 'Select areas with pain'}
        </h4>
        <p className="text-sm text-gray-600 mb-4">
          {locale === 'es' 
            ? 'Haga clic en las partes del cuerpo donde siente dolor o molestias. Puede seleccionar múltiples áreas.'
            : 'Click on the body parts where you feel pain or discomfort. You can select multiple areas.'
          }
        </p>
        
        {/* Legend */}
        <div className="flex justify-center items-center space-x-4 text-xs">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-gray-300 rounded-full mr-1"></div>
            <span className="text-gray-600">
              {locale === 'es' ? 'Sin dolor' : 'No pain'}
            </span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-blue-500 rounded-full mr-1"></div>
            <span className="text-gray-600">
              {locale === 'es' ? 'Hover' : 'Hover'}
            </span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-red-500 rounded-full mr-1"></div>
            <span className="text-gray-600">
              {locale === 'es' ? 'Seleccionado' : 'Selected'}
            </span>
          </div>
        </div>
      </div>

      {/* Selected areas summary */}
      {selectedAreas.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg max-w-md w-full"
        >
          <h5 className="font-medium text-blue-900 mb-2">
            {locale === 'es' ? 'Áreas seleccionadas:' : 'Selected areas:'}
          </h5>
          <div className="flex flex-wrap gap-1">
            {selectedAreas.map(areaId => {
              const part = bodyParts.find(p => p.id === areaId)
              return part ? (
                <span
                  key={areaId}
                  className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                >
                  {part.label[locale as 'en' | 'es']}
                  <button
                    onClick={() => handleAreaClick(areaId)}
                    className="ml-1 text-blue-600 hover:text-blue-800"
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