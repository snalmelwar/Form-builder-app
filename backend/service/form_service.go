package service

import (
	"context"
	"fmt"
	"form-builder/config"
	"form-builder/entity"
	"log"
	"time"

	"go.mongodb.org/mongo-driver/bson"
	"go.mongodb.org/mongo-driver/bson/primitive"
)

func GetAllForms() ([]entity.FormData, error) {
	var formData []entity.FormData
	cursor, err := config.DB.Collection("formData").Find(context.Background(), bson.D{})
	if err != nil {
		log.Fatal(err)
		return formData, err
	}
	if err = cursor.All(context.Background(), &formData); err != nil {
		log.Fatal(err)
		return formData, err
	}
	return formData, nil
}

func GetAllPublishedForms() ([]entity.FormData, error) {
	var formData []entity.FormData
	cursor, err := config.DB.Collection("formData").Find(context.Background(), bson.M{"isDraft": false})
	if err != nil {
		log.Fatal(err)
		return formData, err
	}
	if err = cursor.All(context.Background(), &formData); err != nil {
		log.Fatal(err)
		return formData, err
	}
	return formData, nil
}

func GetAllSavedForms() ([]entity.FormData, error) {
	var formData []entity.FormData
	cursor, err := config.DB.Collection("formData").Find(context.Background(), bson.M{"isDraft": true})
	if err != nil {
		log.Fatal(err)
		return formData, err
	}
	if err = cursor.All(context.Background(), &formData); err != nil {
		log.Fatal(err)
		return formData, err
	}
	return formData, nil
}

func GetFormByID(formID string) (entity.FormData, error) {
	var formData entity.FormData
	objectId, err := primitive.ObjectIDFromHex(formID)
	if err != nil {
		log.Fatal(err)
		return formData, err
	}
	err = config.DB.Collection("formData").FindOne(context.Background(), bson.M{"_id": objectId}).Decode(&formData)
	if err != nil {
		log.Fatal(err)
		return formData, err
	}
	return formData, nil
}

func CreateForm(formData entity.FormData) (entity.FormData, error) {
	formData.CreatedTime = time.Now()
	res, err := config.DB.Collection("formData").InsertOne(context.Background(), formData)
	if err != nil {
		log.Fatal(err)
		return entity.FormData{}, err
	}
	formData.ID = res.InsertedID.(primitive.ObjectID)
	return formData, nil
}

func UpdateForm(formID string, formData entity.FormData) (entity.FormData, error) {
	formData.CreatedTime = time.Now()
	objectId, err := primitive.ObjectIDFromHex(formID)
	if err != nil {
		log.Fatal(err)
		return formData, err
	}
	updateDoc := bson.M{
		"$set": bson.M{
			"title":       formData.Title,
			"description": formData.Description,
			"questions":   formData.Questions,
			"createdBy":   formData.CreatedBy,
			"isDraft":     formData.IsDraft,
			"createdTime": formData.CreatedTime,
		},
	}
	_, err = config.DB.Collection("formData").UpdateOne(context.Background(), bson.M{"_id": objectId}, updateDoc)
	if err != nil {
		log.Fatal(err)
		return entity.FormData{}, err
	}
	return formData, nil
}

func CreateFormResponse(response entity.FormResponse) (entity.FormResponse, error) {
	response.SubmittedTime = time.Now()
	res, err := config.DB.Collection("formResponses").InsertOne(context.Background(), response)
	if err != nil {
		log.Fatal(err)
		return entity.FormResponse{}, err
	}
	fmt.Println("Response inserted with ID:", res.InsertedID)
	return response, nil
}

func GetResponsesByFormID(formID string) ([]entity.FormResponse, error) {
	var responses []entity.FormResponse
	cursor, err := config.DB.Collection("formResponses").Find(context.Background(), bson.M{"formID": formID})
	if err != nil {
		log.Fatal(err)
		return responses, err
	}
	if err = cursor.All(context.Background(), &responses); err != nil {
		log.Fatal(err)
		return responses, err
	}
	return responses, nil
}
