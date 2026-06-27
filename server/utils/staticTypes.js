const _treasuretypes = ["Mage","Thief","Fighter","Priest"]

function createEnum(values){
  return Object.freeze(
    Object.fromEntries(
      values.map(value=>[value, value.toLowerCase()])
    )
  )
}
export const TreasureType = createEnum(_treasuretypes)

const _roomtype = ["Trap","Monster"];
export const RoomType = createEnum(_roomtype)

const _cardType = ["Normal_Hero","Advanced_Hero","Spell","Room","Boss"]
export const CardType = createEnum(_cardType);

const _basicCardEffect = ["Draw_Discard",""]

const _drawDiscardCardType=["Any","Monster","AdvancedMonster","Room","Spell","Trap","AdvancedTrap"];

const _roomEffectType=["Draw_Spell_Over_Room","Discard_Two_Choose_Room_From_Discard","Build_Monster_Draw_Room","Another_Room_Destroyed_Draw_2","May_Destroy_Deal_5_DMG","Adjacent_Monster_Plus_1","Heroes_Dies_Room_From_Discard","Hero_Dies_Heal_Wound",
  "First_Time_Enter_Go_Back","Nothing","Monster_Room_From_Discard","Opponent_Discard_Spell","Cannot_Build_Advanced_Over","Swap_Two_Rooms_In_Any_Dungeon","Destroy_To_Double_Treasure","Destroy_Another_All_Plus_2_For_Turn","Destroy_Room_Opponent_Discard_Random_Room","DMG_Equal_Monster_Room_Count","Play_Spell_Draw_Spell","Lure_Hero","Destroy_Room_To_Kill_Hero","Destroy_Room_Revive_Opponent_Kill","Hero_Dies_Draw_Spell","If_Trap_Adjacent_Plus_2","CounterSpell","Hero_Dies_Draw_Room","Build_Again",
"Destroy_Draw_From_Discard","Hero_Dies_Take_Card_From_Opponent","Draw_2_Spells_Discard_1","Discard_Monster_Draw_Spell"]
export const RoomEffectType = createEnum(_roomEffectType);

const _effectTrigger = ["Once_Per_Turn","On_Build",""]
export const EffectTrigger = createEnum(_effectTrigger);
