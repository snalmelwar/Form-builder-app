package main

import (
	"form-builder/entity"
	"form-builder/service"
	"log"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
)

func main() {
	app := fiber.New()
	app.Use(cors.New())

	app.Post("/forms/create", func(c *fiber.Ctx) error {
		var formData entity.FormData
		err := c.BodyParser(&formData)
		if err != nil {
			return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
				"error": err.Error(),
			})
		}
		formData, _ = service.CreateForm(formData)
		return c.Status(fiber.StatusCreated).JSON(formData)
	})

	app.Get("/forms/:id", func(c *fiber.Ctx) error {
		id := c.Params("id")
		formData, err := service.GetFormByID(id)
		if err != nil {
			log.Fatal(err)
			return c.Status(fiber.StatusBadGateway).JSON(fiber.Map{
				"error": err.Error(),
			})
		}
		return c.Status(fiber.StatusOK).JSON(formData)
	})

	app.Get("/forms", func(c *fiber.Ctx) error {
		formData, err := service.GetAllPublishedForms()
		if err != nil {
			log.Fatal(err)
			return c.Status(fiber.StatusBadGateway).JSON(fiber.Map{
				"error": err.Error(),
			})
		}
		return c.Status(fiber.StatusOK).JSON(formData)
	})

	app.Get("/drafts", func(c *fiber.Ctx) error {
		formData, err := service.GetAllSavedForms()
		if err != nil {
			log.Fatal(err)
			return c.Status(fiber.StatusBadGateway).JSON(fiber.Map{
				"error": err.Error(),
			})
		}
		return c.Status(fiber.StatusOK).JSON(formData)
	})

	app.Get("/drafts/:id", func(c *fiber.Ctx) error {
		id := c.Params("id")
		formData, err := service.GetFormByID(id)
		if err != nil {
			log.Fatal(err)
			return c.Status(fiber.StatusBadGateway).JSON(fiber.Map{
				"error": err.Error(),
			})
		}
		return c.Status(fiber.StatusOK).JSON(formData)
	})

	app.Put("/forms/:id/update", func(c *fiber.Ctx) error {
		id := c.Params("id")
		var formData entity.FormData
		err := c.BodyParser(&formData)
		if err != nil {
			return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
				"error": err.Error(),
			})
		}
		formData, err = service.UpdateForm(id, formData)
		if err != nil {
			return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
				"error": err.Error(),
			})
		}
		return c.Status(fiber.StatusOK).JSON(formData)
	})

	// app.Put("/drafts/:id/publish", func(c *fiber.Ctx) error {
	// 	id := c.Params("id")
	// 	var formData entity.FormData
	// 	err := c.BodyParser(&formData)
	// 	if err != nil {
	// 		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
	// 			"error": err.Error(),
	// 		})
	// 	}
	// 	formData.IsDraft = false
	// 	formData, err = service.UpdateForm(id, formData)
	// 	if err != nil {
	// 		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
	// 			"error": err.Error(),
	// 		})
	// 	}
	// 	return c.Status(fiber.StatusOK).JSON(formData)
	// })

	app.Post("/forms/:id/responses", func(c *fiber.Ctx) error {
		formID := c.Params("id")
		var response entity.FormResponse
		err := c.BodyParser(&response)
		if err != nil {
			return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
				"error": err.Error(),
			})
		}
		response.FormID = formID
		response, err = service.CreateFormResponse(response)
		if err != nil {
			return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
				"error": err.Error(),
			})
		}
		return c.Status(fiber.StatusCreated).JSON(response)
	})

	app.Get("/forms/:id/responses", func(c *fiber.Ctx) error {
		formID := c.Params("id")
		responses, err := service.GetResponsesByFormID(formID)
		if err != nil {
			return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
				"error": err.Error(),
			})
		}
		return c.Status(fiber.StatusOK).JSON(responses)
	})

	// Public endpoint for sharing forms - only published forms
	app.Get("/public/forms/:id", func(c *fiber.Ctx) error {
		id := c.Params("id")
		formData, err := service.GetFormByID(id)
		if err != nil {
			return c.Status(fiber.StatusNotFound).JSON(fiber.Map{
				"error": "Form not found",
			})
		}
		// Only allow access to published forms (not drafts)
		if formData.IsDraft {
			return c.Status(fiber.StatusForbidden).JSON(fiber.Map{
				"error": "This form is not published yet",
			})
		}
		return c.Status(fiber.StatusOK).JSON(formData)
	})

	log.Fatal(app.Listen(":8080"))
}
