package entity

import (
	"time"

	"go.mongodb.org/mongo-driver/bson/primitive"
)

type FormData struct {
	ID          primitive.ObjectID `json:"_id" bson:"_id,omitempty"`
	Title       string             `json:"title" bson:"title"`
	Description string             `json:"description" bson:"description"`
	Questions   []Question         `json:"questions" bson:"questions"`
	CreatedBy   string             `json:"createdBy" bson:"createdBy"`
	CreatedTime time.Time          `json:"createdTime" bson:"createdTime"`
	IsDraft     bool               `json:"isDraft" bson:"isDraft"`
}

type Question struct {
	Order        uint     `json:"order" bson:"order"`
	Type         string   `json:"type" bson:"type"`
	QuestionText string   `json:"questionText" bson:"questionText"`
	Options      []string `json:"options" bson:"options"`
}

type FormResponse struct {
	ID            primitive.ObjectID `json:"_id" bson:"_id,omitempty"`
	FormID        string             `json:"formID" bson:"formID"`
	Answers       []Answer           `json:"answers" bson:"answers"`
	SubmittedTime time.Time          `json:"submittedTime" bson:"submittedTime"`
}

type Answer struct {
	QuestionOrder uint     `json:"questionOrder" bson:"questionOrder"`
	QuestionType  string   `json:"questionType" bson:"questionType"`
	Response      []string `json:"response" bson:"response"`
}
