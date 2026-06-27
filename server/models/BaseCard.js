const { Schema, model } = require('mongoose');
const { CardType } = require('../utils/staticTypes');

const BaseCard =
{
    name: {
        type: String,
        required: true
    },
    type: {
        type: String,
        enum: Object.values(CardType),
        required: true
    },
    

    //think of other general things they all share
}

module.exports = BaseCard;
