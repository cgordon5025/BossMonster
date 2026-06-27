const { Schema, model } = require("mongoose");
const { BaseCard } = require("./BaseCard");
const { TreasureType, RoomType, RoomEffectType, EffectTrigger } = require("../utils/staticTypes");
const RoomCardSchema = new Schema({
    ...BaseCard,
    treasureValue: {
        type: [{
            String,
            enum: Object.values(TreasureType)
        }],
        default: []
    },
    roomType: {
        type: String,
        enum: Object.values(RoomType),
        required: true
    },
    effect: {
        type: String,
        required: true
    },
    hitPoints: {
        type: Number,
        required: true
    },
    advanced: {
        type: Boolean,
        required: true,
        default: false
    },
    effectText:{
        type:String,
        required:true
    },
    effectType:{
        type:String,
        enum:Object.values(RoomEffectType)
    },
    effectTrigger:{
        type:String,
        enum:Object.values(EffectTrigger)
    }
    //think about how to add the effects per card

})