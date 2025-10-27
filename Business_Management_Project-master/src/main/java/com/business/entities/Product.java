package com.business.entities;



import jakarta.persistence.Entity;

import jakarta.persistence.Id;



@Entity

public class Product {

    @Id

    private int pid;

    private String pname;

    private double pprice;

    private String pdescription;

    private String imageUrl;

    private String category;



    // Getters and Setters

    public int getPid() { return pid; }

    public void setPid(int pid) { this.pid = pid; }



    public String getPname() { return pname; }

    public void setPname(String pname) { this.pname = pname; }



    public double getPprice() { return pprice; }

    public void setPprice(double pprice) { this.pprice = pprice; }



    public String getPdescription() { return pdescription; }

    public void setPdescription(String pdescription) { this.pdescription = pdescription; }



    public String getImageUrl() { return imageUrl; }

    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    

    public String getCategory() { return category; }

    public void setCategory(String pcategory) { this.category = category; }

}