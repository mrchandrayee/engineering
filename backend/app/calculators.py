def interpolate(data):
    if data.x1 == data.x2:
        raise ValueError("x1 and x2 must be different.")
    y = data.y1 + (data.x - data.x1) * (data.y2 - data.y1) / (data.x2 - data.x1)
    return {"x": data.x, "y": y}

def concrete_volume(data):
    # All dimensions are metres. The three shapes use rectangular volume.
    base = data.length_m * data.width_m * data.depth_m
    final = base * (1 + data.waste_percent / 100)
    return {
        "net_volume_m3": round(base, 4),
        "waste_percent": data.waste_percent,
        "estimated_order_volume_m3": round(final, 4),
    }

def beam_udl(data):
    # SI conversion: kN/m -> N/m; GPa -> Pa; cm^4 -> m^4.
    L = data.span_m
    w_kn_m = data.load_kn_m
    w_n_m = w_kn_m * 1000
    E_pa = data.elastic_modulus_gpa * 1e9
    I_m4 = data.inertia_cm4 * 1e-8
    reaction = w_kn_m * L / 2
    moment = w_kn_m * L**2 / 8
    deflection_m = 5 * w_n_m * L**4 / (384 * E_pa * I_m4)
    return {
        "left_reaction_kn": round(reaction, 4),
        "right_reaction_kn": round(reaction, 4),
        "max_shear_kn": round(reaction, 4),
        "max_bending_moment_kn_m": round(moment, 4),
        "max_deflection_mm": round(deflection_m * 1000, 4),
    }
