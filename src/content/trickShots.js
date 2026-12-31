// One entry per shot. Each path comes from Orbital Warfare's own physics on the
// map with this seed, and was fired in the live game on 29 December 2026. If the
// game's physics or map generator change, every shot must be worked out again.
export const trickShotSeed = 951486;

export const trickShots = [
  {
    id: "burst",
    name: "Burst",
    about:
      "A wide blast, for when close is good enough. It hits harder at low power.",
    aim: "Angle 158.5°\nPower 30%",
    result:
      "Fired away from the star, it falls back round and lands on Bot 3 after 14 seconds. 33 damage.",
    alt:
      "The shot leaves your platform downwards, sweeps wide below the star and comes up the left side to hit Bot 3.",
    hitAt: "translate(-133 -108)",
    path:
      "M143 309L150 331L153 356L148 381L138 401L125 418L112 431L99 443L86 452L74 460L61 468L49 474L38 479L26 484L15 488L3 491L-8 494L-18 497L-29 499L-39 500L-50 501L-60 501L-70 502L-79 501L-89 501L-98 500L-107 498L-116 496L-125 494L-134 492L-142 489L-151 486L-159 482L-167 478L-175 474L-182 470L-190 465L-197 460L-204 455L-211 449L-217 443L-224 436L-230 430L-236 423L-242 416L-247 408L-253 400L-258 392L-263 384L-267 375L-272 366L-276 357L-280 347L-283 337L-287 327L-290 316L-292 305L-295 294L-297 283L-298 271L-300 259L-301 246L-301 233L-301 220L-301 207L-300 193L-299 179L-297 165L-295 150L-292 135L-288 120L-284 104L-279 88L-273 72L-266 56L-259 39L-250 22L-240 5L-230 -12L-217 -29L-204 -46L-188 -62L-171 -78L-153 -93L-139 -103",
  },
  {
    id: "slug",
    name: "Slug",
    about:
      "The straightforward one, with the biggest single hit in the game. Fire it harder and it hurts more.",
    aim: "Angle 293.5°\nPower 30%",
    result:
      "It slides under the star, then climbs all the way to Bot 2. 53 damage.",
    alt:
      "The shot curves below and left of the star, then climbs to hit Bot 2 at the top left.",
    hitAt: "translate(-539 -480)",
    path:
      "M143 309L123 301L103 295L83 290L63 285L43 280L24 276L5 271L-14 265L-32 259L-50 252L-68 245L-86 237L-103 229L-120 220L-137 210L-153 200L-169 189L-184 178L-198 166L-212 154L-226 141L-239 128L-251 115L-263 102L-275 88L-285 74L-296 60L-306 46L-315 32L-324 17L-332 3L-340 -11L-348 -26L-355 -40L-363 -55L-369 -69L-376 -84L-382 -98L-388 -112L-393 -127L-399 -141L-404 -156L-409 -170L-414 -184L-419 -199L-424 -213L-429 -228L-433 -242L-438 -257L-443 -271L-447 -286L-452 -300L-457 -315L-462 -330L-468 -345L-473 -360L-479 -375L-486 -391L-493 -406L-501 -421L-509 -436L-518 -451L-529 -466",
  },
  {
    id: "cluster",
    name: "Cluster",
    about:
      "Splits into three pieces when it gets near someone. Forgiving, and spiteful.",
    aim: "Angle 29.5°\nPower 30%",
    result:
      "Round the back of the star and into Bot 2, with all three pieces landing. 56 damage.",
    alt:
      "The shot passes right of the star, curls over the top and splits into three pieces that all hit Bot 2.",
    hitAt: "translate(-539 -480)",
    path:
      "M143 309L155 288L165 268L175 247L184 227L192 207L200 186L206 165L212 143L217 121L221 98L224 75L225 52L225 28L224 5L221 -19L217 -43L212 -66L205 -89L197 -111L188 -133L178 -154L166 -174L154 -193L142 -211L128 -229L115 -245L100 -261L86 -276L71 -290L56 -303L41 -315L26 -327L11 -338L-4 -349L-19 -359L-34 -368L-50 -377L-65 -385L-80 -393L-95 -400L-110 -407L-125 -414L-140 -420L-155 -426L-170 -431L-184 -437L-199 -442L-214 -446L-229 -450L-243 -454L-258 -458L-273 -462L-288 -465L-303 -468L-317 -471L-332 -474L-347 -476L-363 -478L-378 -480L-389 -481",
    split:
      "M-389 -481L-433 -485L-481 -486L-532 -484M-389 -481L-434 -479L-481 -474L-536 -466M-389 -481L-432 -491L-479 -498L-539 -502",
  },
  {
    id: "gravity",
    name: "Gravity",
    about:
      "Opens a well after four seconds that bends every shot for three rounds, yours included.",
    aim: "Round 1: gravity, 162° at 30%\nRound 2: slug, 309° at 90%",
    result:
      "Without the well, the slug misses (dotted line). With it, Bot 2 loses 76. It works if nobody burns or opens a well of their own first.",
    alt:
      "A gravity charge opens a well lower left of the star. A slug bends past it to hit Bot 2, where a dotted line shows it would have missed.",
    hitAt: "translate(-539 -480)",
    charge:
      "M143 309L147 323L149 338L148 355L142 371L132 386L119 395L106 402L93 405L80 407L69 408L58 407L48 406L38 404L29 402L20 399L12 396L4 393L-4 389L-11 385L-18 380L-25 375L-31 370L-38 365L-44 359L-50 354L-55 347L-61 341L-66 334L-71 327L-76 320L-80 313L-85 305L-89 296L-93 288L-95 285",
    ghost:
      "M143 309L115 287L87 267L58 246L30 226L2 204L-27 181L-54 157L-81 131L-107 102L-131 72L-153 41L-172 9L-190 -23L-206 -54L-220 -86L-234 -117L-248 -148L-260 -178L-272 -208L-284 -238L-296 -268L-307 -298L-319 -327L-330 -356L-341 -385L-353 -414L-364 -443L-376 -471",
    path:
      "M143 309L121 292L99 276L76 260L54 244L31 228L8 212L-15 195L-39 177L-62 159L-85 141L-108 121L-129 101L-149 80L-169 59L-187 37L-204 16L-221 -6L-236 -27L-251 -49L-266 -70L-280 -91L-294 -112L-307 -133L-320 -154L-333 -174L-346 -195L-359 -215L-371 -236L-383 -256L-396 -277L-408 -297L-420 -317L-433 -337L-445 -358L-458 -378L-471 -398L-484 -418L-498 -439L-512 -459L-527 -478L-532 -484",
  },
];
