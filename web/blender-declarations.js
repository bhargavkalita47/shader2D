/* SPDX-License-Identifier: GPL-2.0-or-later; extracted from Blender Authors' source at 67e5a5f874cf37e2a114cebd24f219d8c44a16ad */
(function(root){root.BlenderDeclarations={
  "Noise": {
    "source": "source/blender/nodes/shader/nodes/node_shader_tex_noise.cc",
    "sockets": [
      {
        "direction": "input",
        "type": "Vector",
        "name": "Vector",
        "identifier": "Vector",
        "default": null,
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": true
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "W",
        "identifier": "W",
        "default": null,
        "min": -1000,
        "max": 1000,
        "subtype": null,
        "conditional": true
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "Scale",
        "identifier": "Scale",
        "default": 5,
        "min": -1000,
        "max": 1000,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "Detail",
        "identifier": "Detail",
        "default": 2,
        "min": 0,
        "max": 15,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "Roughness",
        "identifier": "Roughness",
        "default": 0.5,
        "min": 0,
        "max": 1,
        "subtype": "PROP_FACTOR",
        "conditional": false
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "Lacunarity",
        "identifier": "Lacunarity",
        "default": 2,
        "min": 0,
        "max": 1000,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "Offset",
        "identifier": "Offset",
        "default": 0,
        "min": -1000,
        "max": 1000,
        "subtype": null,
        "conditional": true
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "Gain",
        "identifier": "Gain",
        "default": 1,
        "min": 0,
        "max": 1000,
        "subtype": null,
        "conditional": true
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "Distortion",
        "identifier": "Distortion",
        "default": 0,
        "min": -1000,
        "max": 1000,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "output",
        "type": "Float",
        "name": "Factor",
        "identifier": "Fac",
        "default": null,
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "output",
        "type": "Color",
        "name": "Color",
        "identifier": "Color",
        "default": null,
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": false
      }
    ]
  },
  "WhiteNoise": {
    "source": "source/blender/nodes/shader/nodes/node_shader_tex_white_noise.cc",
    "sockets": [
      {
        "direction": "input",
        "type": "Vector",
        "name": "Vector",
        "identifier": "Vector",
        "default": null,
        "min": -10000,
        "max": 10000,
        "subtype": null,
        "conditional": true
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "W",
        "identifier": "W",
        "default": null,
        "min": -10000,
        "max": 10000,
        "subtype": null,
        "conditional": true
      },
      {
        "direction": "output",
        "type": "Float",
        "name": "Value",
        "identifier": "Value",
        "default": null,
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "output",
        "type": "Color",
        "name": "Color",
        "identifier": "Color",
        "default": null,
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": false
      }
    ]
  },
  "Wave": {
    "source": "source/blender/nodes/shader/nodes/node_shader_tex_wave.cc",
    "sockets": [
      {
        "direction": "input",
        "type": "Vector",
        "name": "Vector",
        "identifier": "Vector",
        "default": null,
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "Scale",
        "identifier": "Scale",
        "default": 5,
        "min": -1000,
        "max": 1000,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "Distortion",
        "identifier": "Distortion",
        "default": 0,
        "min": -1000,
        "max": 1000,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "Detail",
        "identifier": "Detail",
        "default": 2,
        "min": 0,
        "max": 15,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "Detail Scale",
        "identifier": "Detail Scale",
        "default": 1,
        "min": -1000,
        "max": 1000,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "Detail Roughness",
        "identifier": "Detail Roughness",
        "default": 0.5,
        "min": 0,
        "max": 1,
        "subtype": "PROP_FACTOR",
        "conditional": false
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "Phase Offset",
        "identifier": "Phase Offset",
        "default": 0,
        "min": -1000,
        "max": 1000,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "output",
        "type": "Color",
        "name": "Color",
        "identifier": "Color",
        "default": null,
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "output",
        "type": "Float",
        "name": "Factor",
        "identifier": "Fac",
        "default": null,
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": false
      }
    ]
  },
  "Gradient": {
    "source": "source/blender/nodes/shader/nodes/node_shader_tex_gradient.cc",
    "sockets": [
      {
        "direction": "input",
        "type": "Vector",
        "name": "Vector",
        "identifier": "Vector",
        "default": null,
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "output",
        "type": "Color",
        "name": "Color",
        "identifier": "Color",
        "default": null,
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "output",
        "type": "Float",
        "name": "Factor",
        "identifier": "Fac",
        "default": null,
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": false
      }
    ]
  },
  "Checker": {
    "source": "source/blender/nodes/shader/nodes/node_shader_tex_checker.cc",
    "sockets": [
      {
        "direction": "input",
        "type": "Vector",
        "name": "Vector",
        "identifier": "Vector",
        "default": null,
        "min": -10000,
        "max": 10000,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "input",
        "type": "Color",
        "name": "Color1",
        "identifier": "Color1",
        "default": [
          0.8,
          0.8,
          0.8,
          1
        ],
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "input",
        "type": "Color",
        "name": "Color2",
        "identifier": "Color2",
        "default": [
          0.2,
          0.2,
          0.2,
          1
        ],
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "Scale",
        "identifier": "Scale",
        "default": 5,
        "min": -10000,
        "max": 10000,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "output",
        "type": "Color",
        "name": "Color",
        "identifier": "Color",
        "default": null,
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "output",
        "type": "Float",
        "name": "Factor",
        "identifier": "Fac",
        "default": null,
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": false
      }
    ]
  },
  "Brick": {
    "source": "source/blender/nodes/shader/nodes/node_shader_tex_brick.cc",
    "sockets": [
      {
        "direction": "input",
        "type": "Vector",
        "name": "Vector",
        "identifier": "Vector",
        "default": null,
        "min": -10000,
        "max": 10000,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "input",
        "type": "Color",
        "name": "Color1",
        "identifier": "Color1",
        "default": [
          0.8,
          0.8,
          0.8,
          1
        ],
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "input",
        "type": "Color",
        "name": "Color2",
        "identifier": "Color2",
        "default": [
          0.2,
          0.2,
          0.2,
          1
        ],
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "input",
        "type": "Color",
        "name": "Mortar",
        "identifier": "Mortar",
        "default": [
          0,
          0,
          0,
          1
        ],
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "Scale",
        "identifier": "Scale",
        "default": 5,
        "min": -1000,
        "max": 1000,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "Mortar Size",
        "identifier": "Mortar Size",
        "default": 0.02,
        "min": 0,
        "max": 0.125,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "Mortar Smooth",
        "identifier": "Mortar Smooth",
        "default": 0.1,
        "min": 0,
        "max": 1,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "Bias",
        "identifier": "Bias",
        "default": null,
        "min": -1,
        "max": 1,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "Brick Width",
        "identifier": "Brick Width",
        "default": 0.5,
        "min": 0.01,
        "max": 100,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "Row Height",
        "identifier": "Row Height",
        "default": 0.25,
        "min": 0.01,
        "max": 100,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "output",
        "type": "Color",
        "name": "Color",
        "identifier": "Color",
        "default": null,
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "output",
        "type": "Float",
        "name": "Factor",
        "identifier": "Fac",
        "default": null,
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": false
      }
    ]
  },
  "Magic": {
    "source": "source/blender/nodes/shader/nodes/node_shader_tex_magic.cc",
    "sockets": [
      {
        "direction": "input",
        "type": "Vector",
        "name": "Vector",
        "identifier": "Vector",
        "default": null,
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "Scale",
        "identifier": "Scale",
        "default": 5,
        "min": -1000,
        "max": 1000,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "Distortion",
        "identifier": "Distortion",
        "default": 1,
        "min": -1000,
        "max": 1000,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "output",
        "type": "Color",
        "name": "Color",
        "identifier": "Color",
        "default": null,
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "output",
        "type": "Float",
        "name": "Factor",
        "identifier": "Fac",
        "default": null,
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": false
      }
    ]
  },
  "Mapping": {
    "source": "source/blender/nodes/shader/nodes/node_shader_mapping.cc",
    "sockets": [
      {
        "direction": "input",
        "type": "Vector",
        "name": "Vector",
        "identifier": "Vector",
        "default": [
          0,
          0,
          0
        ],
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "input",
        "type": "Vector",
        "name": "Location",
        "identifier": "Location",
        "default": [
          0,
          0,
          0
        ],
        "min": null,
        "max": null,
        "subtype": "PROP_TRANSLATION",
        "conditional": false
      },
      {
        "direction": "input",
        "type": "Vector",
        "name": "Rotation",
        "identifier": "Rotation",
        "default": [
          0,
          0,
          0
        ],
        "min": null,
        "max": null,
        "subtype": "PROP_EULER",
        "conditional": false
      },
      {
        "direction": "input",
        "type": "Vector",
        "name": "Scale",
        "identifier": "Scale",
        "default": [
          1,
          1,
          1
        ],
        "min": null,
        "max": null,
        "subtype": "PROP_XYZ",
        "conditional": false
      },
      {
        "direction": "output",
        "type": "Vector",
        "name": "Vector",
        "identifier": "Vector",
        "default": null,
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": false
      }
    ]
  },
  "HSV": {
    "source": "source/blender/nodes/shader/nodes/node_shader_hueSatVal.cc",
    "sockets": [
      {
        "direction": "input",
        "type": "Float",
        "name": "Hue",
        "identifier": "Hue",
        "default": 0.5,
        "min": 0,
        "max": 1,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "Saturation",
        "identifier": "Saturation",
        "default": 1,
        "min": 0,
        "max": 2,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "Value",
        "identifier": "Value",
        "default": 1,
        "min": 0,
        "max": 2,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "Factor",
        "identifier": "Fac",
        "default": 1,
        "min": 0,
        "max": 1,
        "subtype": "PROP_FACTOR",
        "conditional": false
      },
      {
        "direction": "input",
        "type": "Color",
        "name": "Color",
        "identifier": "Color",
        "default": [
          0.8,
          0.8,
          0.8,
          1
        ],
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "output",
        "type": "Color",
        "name": "Color",
        "identifier": "Color",
        "default": null,
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": false
      }
    ]
  },
  "Voronoi": {
    "source": "source/blender/nodes/shader/nodes/node_shader_tex_voronoi.cc",
    "sockets": [
      {
        "direction": "input",
        "type": "Vector",
        "name": "Vector",
        "identifier": "Vector",
        "default": null,
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": true
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "W",
        "identifier": "W",
        "default": null,
        "min": -1000,
        "max": 1000,
        "subtype": null,
        "conditional": true
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "Scale",
        "identifier": "Scale",
        "default": 5,
        "min": -1000,
        "max": 1000,
        "subtype": null,
        "conditional": false
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "Detail",
        "identifier": "Detail",
        "default": 0,
        "min": 0,
        "max": 15,
        "subtype": null,
        "conditional": true
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "Roughness",
        "identifier": "Roughness",
        "default": 0.5,
        "min": 0,
        "max": 1,
        "subtype": "PROP_FACTOR",
        "conditional": true
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "Lacunarity",
        "identifier": "Lacunarity",
        "default": 2,
        "min": 0,
        "max": 1000,
        "subtype": null,
        "conditional": true
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "Smoothness",
        "identifier": "Smoothness",
        "default": 1,
        "min": 0,
        "max": 1,
        "subtype": "PROP_FACTOR",
        "conditional": true
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "Exponent",
        "identifier": "Exponent",
        "default": 0.5,
        "min": 0,
        "max": 32,
        "subtype": null,
        "conditional": true
      },
      {
        "direction": "input",
        "type": "Float",
        "name": "Randomness",
        "identifier": "Randomness",
        "default": 1,
        "min": 0,
        "max": 1,
        "subtype": "PROP_FACTOR",
        "conditional": false
      },
      {
        "direction": "output",
        "type": "Float",
        "name": "Distance",
        "identifier": "Distance",
        "default": null,
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": true
      },
      {
        "direction": "output",
        "type": "Color",
        "name": "Color",
        "identifier": "Color",
        "default": null,
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": true
      },
      {
        "direction": "output",
        "type": "Vector",
        "name": "Position",
        "identifier": "Position",
        "default": null,
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": true
      },
      {
        "direction": "output",
        "type": "Float",
        "name": "W",
        "identifier": "W",
        "default": null,
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": true
      },
      {
        "direction": "output",
        "type": "Float",
        "name": "Radius",
        "identifier": "Radius",
        "default": null,
        "min": null,
        "max": null,
        "subtype": null,
        "conditional": true
      }
    ]
  }
};if(typeof module!=='undefined')module.exports=root.BlenderDeclarations;})(globalThis);
